
const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const userController = require('../controller/userController');

// Create a new user
router.post('/user', userController.CreateNewUser); // ফাংশন হিসেবে CreateNewUser পাঠানো হচ্ছে

// Get all users
router.get('/users', userController.getAllUsers); // ফাংশন হিসেবে getAllUsers পাঠানো হচ্ছে

// Get a single user
router.get('/user/:id', userController.getSingleUser); // ফাংশন হিসেবে getSingleUser পাঠানো হচ্ছে

// Update a user
router.patch('/user/:id', userController.updateUser); // ফাংশন হিসেবে updateUser পাঠানো হচ্ছে

// Delete a user
router.delete('/user/:id', authController.protect, authController.permitedTo(['user']), userController.deleteUser); // ফাংশন হিসেবে deleteUser পাঠানো হচ্ছে

module.exports = router;


// Atlas All postman route

// POST: localhost:3000/api/user ---> Create new User
// GET: localhost:3000/api/users  ---> Get All User
// GET: localhost:3000/api/user/68906836bed355120cc198c1  --> Get user by id
// PATCH: localhost:3000/api/user/68906836bed355120cc198c1 --> Update user by id
// DELETE: localhost:3000/api/user/68906836bed355120cc198c1 --> Delete user by id








// const express = require('express')
// const router = express.Router();
// const userController = require('../controller/userController')

// /*
// http://localhost:3000/api/user  POST
// http://localhost:3000/api/user  GET
// http://localhost:3000/api/user/2  GET
// http://localhost:3000/api/user/2  PATCH
// http://localhost:3000/api/user/2 DELETE

// */

// console.log('here');

// // create User
// router.post('/', userController.CreateNewUser)

// // All Users
// router.get('/', userController.getAllUsers)

// // Get data as single user with id
// router.get('/:id', userController.getSingleUser)

// // Update user
// router.patch('/:id', userController.updateUser)

// // delete user
// router.delete('/:id', userController.deleteUser)

// module.exports = router;