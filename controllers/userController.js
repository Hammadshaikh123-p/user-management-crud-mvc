const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');

// Check API or EJS request
const isApi = (req) => req.baseUrl === '/api/users';

// Error Handling
const handleError = (req, res, status, message) => {
    if (isApi(req)) {
        return res.status(status).json({ message });
    }

    return res.status(status).send(message);
};

// Input Validation
const validate = (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const message = errors.array()
            .map(error => error.msg)
            .join(', ');

        handleError(req, res, 400, message);
        return false;
    }

    return true;
};

// Get All Users
exports.getAllUsers = (req, res) => {

    User.getAll((err, result) => {

        if (err) {
            return handleError(req, res, 500, "Database Error");
        }

        if (isApi(req)) {
            return res.json({
                message: "Success",
                data: result
            });
        }

        res.render('index', {
            users: result
        });

    });

};

// Get Single User
exports.getUserById = (req, res) => {

    if (!validate(req, res)) return;

    User.getById(req.params.id, (err, result) => {

        if (err) {
            return handleError(req, res, 500, "Database Error");
        }

        if (result.length === 0) {
            return handleError(req, res, 404, "User Not Found");
        }

        if (isApi(req)) {
            return res.json({
                message: "Success",
                data: result[0]
            });
        }

        res.render('edit', {
            user: result[0]
        });

    });

};

// Show Create User Form
exports.createForm = (req, res) => {
    res.render('create');
};

// Create User
exports.createUser = (req, res) => {

    if (!validate(req, res)) return;

    const { name, email, password, status } = req.body;

    const data = {
        name,
        email,
        password: bcrypt.hashSync(password, 10),
        status
    };

    User.create(data, (err, result) => {

        if (err) {
            return handleError(req, res, 500, "Database Error");
        }

        if (isApi(req)) {
            return res.status(201).json({
                message: "User Created Successfully",
                id: result.insertId
            });
        }

        res.redirect('/users');

    });

};

// Update User
exports.updateUser = (req, res) => {

    if (!validate(req, res)) return;

    const { name, email, password, status } = req.body;

    const data = {
        name,
        email,
        password: bcrypt.hashSync(password, 10),
        status
    };

    User.update(req.params.id, data, (err, result) => {

        if (err) {
            return handleError(req, res, 500, "Database Error");
        }

        if (result.affectedRows === 0) {
            return handleError(req, res, 404, "User Not Found");
        }

        if (isApi(req)) {
            return res.json({
                message: "User Updated Successfully"
            });
        }

        res.redirect('/users');

    });

};

// Delete User
exports.deleteUser = (req, res) => {

    if (!validate(req, res)) return;

    User.delete(req.params.id, (err, result) => {

        if (err) {
            return handleError(req, res, 500, "Database Error");
        }

        if (result.affectedRows === 0) {
            return handleError(req, res, 404, "User Not Found");
        }

        if (isApi(req)) {
            return res.json({
                message: "User Deleted Successfully"
            });
        }

        res.redirect('/users');

    });

};