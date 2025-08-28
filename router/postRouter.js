const express = require('express');
const router = express.Router();
const PostController = require('../controller/postController');
const authController = require('../controller/authController');
//const { CreateNewUser, getAllUsers, getSingleUser, updateUser, deleteUser } = require('../controller/userController');

// Create a new post
router.post('/post', authController.protect,PostController.CreateNewPost); // ফাংশন হিসেবে CreateNewUser পাঠানো হচ্ছে

// Get all post
router.get('/posts', PostController.getAllPost); // ফাংশন হিসেবে getAllUsers পাঠানো হচ্ছে

// Get a single post
router.get('/post/:id', PostController.getSinglePost); // ফাংশন হিসেবে getSingleUser পাঠানো হচ্ছে

// Get posts by User ID
router.get('/posts/user/:userId', PostController.getPostsByUserId);


// Roles: MAnager , Admin
// Update a post
router.patch('/post/:id', authController.protect,
     authController.permitedTo(['manager', 'admin', 'accountant','user']),
     PostController.updatePost); // ফাংশন হিসেবে updateUser পাঠানো হচ্ছে


// Roles: Admin
// Delete a post
router.delete('/post/:id', authController.protect,
     authController.permitedTo(['manager', 'admin', 'user']),
     PostController.deletePost); // ফাংশন হিসেবে deleteUser পাঠানো হচ্ছে

module.exports = router;

