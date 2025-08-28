
const express = require('express');
const authController = require('../controller/authController');
const router = express.Router();
//const { CreateNewUser, getAllUsers, getSingleUser, updateUser, deleteUser } = require('../controller/userController');

// Create a new user or sign Up
router.post('/auth/signUp', authController.signUp);
router.post('/auth/signIn', authController.signIn);

module.exports = router;