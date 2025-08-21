const asyncHandler = require('express-async-handler');

exports.getGoals = (req, res) => {
  res.status(200).json({ message: 'get goals' });
};

exports.setGoal = asyncHandler(async (req, res) => {
  if (!req.body) {
    res.status(400);
    throw new Error('Bad Request');
  }
  res.status(200).json({ message: 'set goal' });
});

exports.getGoal = asyncHandler(async (req, res) => {
  res.status(200).json({ message: `get goal ${req.params.id}` });
});

exports.updateGoal = asyncHandler(async (req, res) => {
  res.status(200).json({ message: `Update goal ${req.params.id}` });
});

exports.deleteGoal = asyncHandler(async (req, res) => {
  res.status(200).json({ message: `Delete goal ${req.params.id}` });
});
