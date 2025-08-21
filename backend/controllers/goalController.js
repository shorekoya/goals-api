const asyncHandler = require('express-async-handler');
const Goal = require('../models/goalModel');

exports.getGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find();

  res.status(200).json(goals);
});

exports.setGoal = asyncHandler(async (req, res) => {
  if (!req.body) {
    res.status(400);
    throw new Error('Bad Request');
  }
  const goal = await Goal.create({
    text: req.body.text,
  });

  res.status(201).json(goal);
});

exports.getGoal = asyncHandler(async (req, res) => {
  res.status(200).json({ message: `get goal ${req.params.id}` });
});

exports.updateGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  res.status(200).json(goal);
});

exports.deleteGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findByIdAndDelete(req.params.id);

  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  res.status(200).json({ id: req.params.id });
});
