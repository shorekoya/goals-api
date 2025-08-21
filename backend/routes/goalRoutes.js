const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goalController');

router.route('/').get(goalController.getGoals).post(goalController.setGoal);

router
  .route('/:id')
  .get(goalController.getGoal)
  .put(goalController.updateGoal)
  .delete(goalController.deleteGoal);

module.exports = router;
