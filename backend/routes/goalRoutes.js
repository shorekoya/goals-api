const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goalController');
const { getGoals, setGoal, getGoal, updateGoal, deleteGoal } = goalController;
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getGoals).post(protect, setGoal);

router
  .route('/:id')
  .get(protect, getGoal)
  .put(protect, updateGoal)
  .delete(protect, deleteGoal);

module.exports = router;
