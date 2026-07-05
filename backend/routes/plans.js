const express = require('express');
const { auth } = require('../middleware/auth');
const { getWorkoutPlan, generateWorkoutPlan } = require('../controllers/planController');
const router = express.Router();

router.use(auth);
router.get('/', getWorkoutPlan);
router.post('/generate', generateWorkoutPlan);

module.exports = router;
