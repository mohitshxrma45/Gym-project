const express = require('express');
const { auth } = require('../middleware/auth');
const { getMealPlan, generateMealPlan } = require('../controllers/mealController');
const router = express.Router();

router.use(auth);
router.get('/', getMealPlan);
router.post('/generate', generateMealPlan);

module.exports = router;
