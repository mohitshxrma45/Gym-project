const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Exercise = require('./models/Exercise');

dotenv.config();

const exercises = [
  {
    name: 'Bench Press',
    muscle: 'Chest',
    difficulty: 'Intermediate',
    sets: '4 x 8-10',
    reps: '8-10',
    instructions: 'Lie back on the bench and press the bar upward, keeping your elbows tucked.',
    equipment: 'Barbell',
    demoUrl: ''
  },
  {
    name: 'Push-up',
    muscle: 'Chest',
    difficulty: 'Beginner',
    sets: '3 x 12',
    reps: '12',
    instructions: 'Keep your body straight and lower until your chest nearly touches the floor.',
    equipment: 'Bodyweight',
    demoUrl: ''
  },
  {
    name: 'Dumbbell Shoulder Press',
    muscle: 'Shoulders',
    difficulty: 'Intermediate',
    sets: '3 x 10',
    reps: '10',
    instructions: 'Press the dumbbells overhead with a controlled motion.',
    equipment: 'Dumbbells',
    demoUrl: ''
  },
  {
    name: 'Squat',
    muscle: 'Legs',
    difficulty: 'Intermediate',
    sets: '4 x 8',
    reps: '8',
    instructions: 'Keep your chest upright and sit back into your hips.',
    equipment: 'Barbell',
    demoUrl: ''
  },
  {
    name: 'Plank',
    muscle: 'Abs',
    difficulty: 'Beginner',
    sets: '3 x 45s',
    reps: '45 sec',
    instructions: 'Hold a straight line from head to heels while bracing the core.',
    equipment: 'Bodyweight',
    demoUrl: ''
  }
];

const importData = async () => {
  try {
    await connectDB();
    await Exercise.deleteMany();
    await Exercise.insertMany(exercises);

    const adminEmail = 'Harsh@0105.com';
    const existing = await User.findOne({ email: adminEmail });
    if (!existing) {
      const password = await bcrypt.hash('Harsh123', 10);
      await User.create({
        name: 'FitAI Admin',
        email: adminEmail,
        password,
        age: 28,
        gender: 'male',
        height: 180,
        weight: 75,
        fitnessLevel: 'advanced',
        goal: 'maintenance',
        workoutPreference: 'gym',
        dietPreference: 'non-veg',
        isAdmin: true,
        currentCalories: 2200
      });
    }

    console.log('Sample data imported successfully');
    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

importData();
