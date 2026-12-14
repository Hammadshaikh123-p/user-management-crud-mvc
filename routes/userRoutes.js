const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');

const {
    userValidation,
    idValidation
} = require('../validators/userValidator');

// Show All Users
router.get('/', controller.getAllUsers);

// Show Create Form
router.get('/create', controller.createForm);

// Create User
router.post('/', userValidation, controller.createUser);

// Show Edit Form
router.get('/:id/edit', idValidation, controller.getUserById);

// Update User
router.put('/:id', idValidation, userValidation, controller.updateUser);

// Delete User
router.delete('/:id', idValidation, controller.deleteUser);

module.exports = router;