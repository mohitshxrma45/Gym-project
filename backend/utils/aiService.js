const OpenAI = require('openai');

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

const mockWorkoutPlans = {
  'Beginner full body': [
    { day: 'Monday', focus: 'Full Body', exercises: ['Bodyweight Squats', 'Incline Push-ups', 'Bent-over Rows', 'Plank'] },
    { day: 'Wednesday', focus: 'Full Body', exercises: ['Goblet Squats', 'Dumbbell Shoulder Press', 'Romanian Deadlift', 'Bicycle Crunches'] },
    { day: 'Friday', focus: 'Full Body', exercises: ['Lunges', 'Chest Press', 'Lat Pulldown', 'Bird Dog'] }
  ],
  'Push pull legs': [
    { day: 'Monday', focus: 'Push', exercises: ['Bench Press', 'Incline Dumbbell Press', 'Triceps Dips'] },
    { day: 'Wednesday', focus: 'Pull', exercises: ['Pull-ups', 'Seated Rows', 'Bicep Curls'] },
    { day: 'Friday', focus: 'Legs', exercises: ['Squats', 'Deadlifts', 'Leg Press'] }
  ],
  'Fat loss plan': [
    { day: 'Monday', focus: 'Conditioning', exercises: ['Circuit Training', 'Jump Rope', 'Mountain Climbers'] },
    { day: 'Wednesday', focus: 'Strength + Cardio', exercises: ['Kettlebell Swings', 'Burpees', 'Walking Lunges'] },
    { day: 'Friday', focus: 'Metabolic', exercises: ['Rowing', 'Push-ups', 'Plank Jacks'] }
  ],
  'Home dumbbell plan': [
    { day: 'Monday', focus: 'Upper Body', exercises: ['Dumbbell Floor Press', 'Single-arm Row', 'Lateral Raises'] },
    { day: 'Wednesday', focus: 'Lower Body', exercises: ['Dumbbell Romanian Deadlift', 'Split Squats', 'Calf Raises'] },
    { day: 'Friday', focus: 'Full Body', exercises: ['Dumbbell Thrusters', 'Renegade Rows', 'Russian Twists'] }
  ],
  'Gym hypertrophy plan': [
    { day: 'Monday', focus: 'Chest & Shoulders', exercises: ['Flat Bench Press', 'Cable Fly', 'Arnold Press'] },
    { day: 'Wednesday', focus: 'Back & Arms', exercises: ['Barbell Row', 'Seated Cable Row', 'Hammer Curls'] },
    { day: 'Friday', focus: 'Legs', exercises: ['Front Squat', 'Leg Extensions', 'Hamstring Curl'] }
  ]
};

const mockMealPlans = ({ goal, weight, dietPreference, calories }) => {
  const base = dietPreference === 'veg' ? 'Paneer salad' : 'Tandoori chicken';
  return {
    goal,
    calories,
    nutritionNotes: `A balanced Indian-style plan with protein-rich meals and hydration reminders for ${goal}.`,
    meals: [
      { name: 'Breakfast', type: 'Breakfast', items: dietPreference === 'veg' ? ['Oats upma', 'Greek yogurt', 'Fruit bowl'] : ['Egg bhurji', 'Roti', 'Smoothie'], protein: 25 },
      { name: 'Lunch', type: 'Lunch', items: dietPreference === 'veg' ? ['Dal chawal', 'Mixed vegetable curry', 'Salad'] : ['Chicken curry', 'Brown rice', 'Cucumber raita'], protein: 35 },
      { name: 'Snacks', type: 'Snack', items: dietPreference === 'veg' ? ['Roasted chickpeas', 'Masala peanuts'] : ['Boiled eggs', 'Paneer tikka'], protein: 15 },
      { name: 'Dinner', type: 'Dinner', items: dietPreference === 'veg' ? ['Vegetable stir-fry', 'Quinoa', 'Curd'] : ['Grilled fish', 'Steamed veggies', 'Roti'], protein: 30 }
    ],
    proteinTarget: Math.round(weight * 1.8),
    waterIntake: 3.5
  };
};

const generateAIResponse = async (prompt) => {
  if (!openai) {
    return `Mock AI response: ${prompt.slice(0, 120)}...`;
  }

  const model = process.env.AI_MODEL || 'gpt-4o-mini';
  const response = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: 'You are a friendly fitness coach providing concise workout and nutrition guidance.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.8,
    max_tokens: 500
  });

  return response.choices[0].message?.content?.trim() || 'Sorry, I could not generate a response at this time.';
};

const buildWorkoutPlan = async ({ goal, fitnessLevel, workoutPreference }) => {
  const key = goal === 'muscle gain' ? 'Gym hypertrophy plan' : goal === 'fat loss' ? 'Fat loss plan' : fitnessLevel === 'beginner' ? 'Beginner full body' : workoutPreference === 'home' ? 'Home dumbbell plan' : 'Push pull legs';
  const schedule = mockWorkoutPlans[key] || mockWorkoutPlans['Beginner full body'];
  return {
    planType: key,
    schedule,
    notes: `Personalized ${key.toLowerCase()} for ${fitnessLevel} users with ${workoutPreference} preference.`
  };
};

const buildMealPlan = async ({ goal, weight, dietPreference, calories }) => {
  return mockMealPlans({ goal, weight, dietPreference, calories: calories || 2000 });
};

module.exports = { generateAIResponse, buildWorkoutPlan, buildMealPlan };