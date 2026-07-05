const express = require('express');
const { auth, adminAuth } = require('../middleware/auth');
const { getUsers, getAnalytics, createExercise, updateExercise, deleteExercise } = require('../controllers/adminController');
const router = express.Router();

router.use(auth, adminAuth);
router.get('/users', getUsers);
router.get('/analytics', getAnalytics);
router.post('/exercises', createExercise);
router.put('/exercises/:id', updateExercise);
router.delete('/exercises/:id', deleteExercise);

module.exports = router;
