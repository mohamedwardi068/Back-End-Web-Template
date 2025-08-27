const express = require("express");
const app = express();
const userRouter = require("./user/user-router"); // Ensure this path is correct

const api = express.Router();

app.use(express.json());

// Mount the user router under /api/users
api.use('/users', userRouter);

module.exports = api;
