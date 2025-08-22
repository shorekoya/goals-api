const asyncHandler = require('express-async-handler');
const Goal = require('../models/goalModel');
const User = require('../models/userModel');

const getGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ user: req.user.id });

  res.status(200).json(goals);
});

const setGoal = asyncHandler(async (req, res) => {
  if (!req.body) {
    res.status(400);
    throw new Error('Bad Request');
  }
  const goal = await Goal.create({
    text: req.body.text,
    user: req.user.id,
  });

  res.status(201).json(goal);
});

const getGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  res.status(200).json(goal);
});

const updateGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  // Check logged-in user
  const user = await User.findById(req.user.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Make sure the logged-in user matches the goal owner
  if (goal.user.toString() !== user.id) {
    res.status(403);
    throw new Error('Not authorized');
  }

  // Now update (safe to do since ownership is confirmed)
  const updatedGoal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    message: 'Goal updated successfully',
    goal: updatedGoal,
  });
});

const deleteGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  // Check logged-in user
  const user = await User.findById(req.user.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Make sure the logged-in user matches the goal owner
  if (goal.user.toString() !== user.id) {
    res.status(403);
    throw new Error('Not authorized');
  }

  // Now safe to delete
  await goal.deleteOne();

  res.status(200).json({
    message: 'Goal deleted successfully',
  });
});

module.exports = {
  getGoals,
  setGoal,
  getGoal,
  updateGoal,
  deleteGoal,
};
