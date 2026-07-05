const express = require('express');
const { auth } = require('../middleware/auth');
const { listExercises, addExercise, updateExercise, removeExercise } = require('../controllers/exerciseController');
const router = express.Router();

router.get('/', auth, listExercises);
router.post('/', auth, addExercise);
router.put('/:id', auth, updateExercise);
router.delete('/:id', auth, removeExercise);

module.exports = router;
