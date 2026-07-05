const Exercise = require('../models/Exercise');

exports.listExercises = async (req, res) => {
  const { muscle } = req.query;
  const mockExercises = [
    { name: 'Push-up', muscle: 'Chest', difficulty: 'Beginner', sets: 3, reps: 12, instructions: 'Keep your body straight and lower yourself until your chest nearly touches the floor.', equipment: 'None', demoUrl: '' },
    { name: 'Squat', muscle: 'Legs', difficulty: 'Beginner', sets: 3, reps: 15, instructions: 'Keep your back straight and lower your hips until your thighs are parallel to the floor.', equipment: 'None', demoUrl: '' },
    { name: 'Plank', muscle: 'Abs', difficulty: 'Beginner', sets: 3, reps: 30, instructions: 'Hold your body in a straight line, supported by your forearms and toes.', equipment: 'None', demoUrl: '' },
    { name: 'Bicep Curl', muscle: 'Arms', difficulty: 'Beginner', sets: 3, reps: 12, instructions: 'Curl the dumbbells up while keeping your elbows close to your torso.', equipment: 'Dumbbells', demoUrl: '' },
    { name: 'Shoulder Press', muscle: 'Shoulders', difficulty: 'Beginner', sets: 3, reps: 10, instructions: 'Press the dumbbells overhead until your arms are fully extended.', equipment: 'Dumbbells', demoUrl: '' },
    { name: 'Bent-over Row', muscle: 'Back', difficulty: 'Beginner', sets: 3, reps: 12, instructions: 'Pull the dumbbells towards your waist while keeping your back straight.', equipment: 'Dumbbells', demoUrl: '' }
  ];

  try {
    const filter = muscle ? { muscle } : {};
    const exercises = await Exercise.find(filter).sort({ muscle: 1, name: 1 });
    if (exercises.length === 0) {
      const filtered = muscle ? mockExercises.filter(e => e.muscle.toLowerCase() === muscle.toLowerCase()) : mockExercises;
      return res.json(filtered);
    }
    res.json(exercises);
  } catch (error) {
    // Fallback to mock exercises if DB is unavailable
    console.error('Exercise listing failed, using fallback data:', error.message);
    const filtered = muscle ? mockExercises.filter(e => e.muscle.toLowerCase() === muscle.toLowerCase()) : mockExercises;
    res.json(filtered);
  }
};

exports.addExercise = async (req, res) => {
  const { name, muscle, difficulty, sets, reps, instructions, equipment, demoUrl } = req.body;
  const exercise = await Exercise.create({ name, muscle, difficulty, sets, reps, instructions, equipment, demoUrl });
  res.status(201).json(exercise);
};

exports.updateExercise = async (req, res) => {
  const exercise = await Exercise.findById(req.params.id);
  if (!exercise) return res.status(404).json({ message: 'Exercise not found' });
  Object.assign(exercise, req.body);
  await exercise.save();
  res.json(exercise);
};

exports.removeExercise = async (req, res) => {
  await Exercise.findByIdAndDelete(req.params.id);
  res.json({ message: 'Exercise removed' });
};
