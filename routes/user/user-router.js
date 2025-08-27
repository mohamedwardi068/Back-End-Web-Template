const express = require('express');
const { signup, login } = require('./user-Controller');

const userRouter = express.Router();

// Use built-in JSON middleware
userRouter.use(express.json());

// User routes
userRouter.post('/signup', signup);
userRouter.post('/login', login);


// Global error handler
userRouter.use((err,  res) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

module.exports = userRouter;
