const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');

const {
    userValidation,
    idValidation
} = require('../validators/userValidator');

// Get All Users
router.get('/', controller.getAllUsers);

// Get Single User
router.get('/:id', idValidation, controller.getUserById);

// Create User
router.post('/', userValidation, controller.createUser);

// Update User
router.put('/:id', idValidation, userValidation, controller.updateUser);

// Delete User
router.delete('/:id', idValidation, controller.deleteUser);

module.exports = router;