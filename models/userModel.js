const db = require('../config/db');

const User = {

    // Get All Users
    getAll: (callback) => {
        const sql = "SELECT id, name, email, status, createdAt, updatedAt FROM users";
        db.query(sql, callback);
    },

    // Get Single User
    getById: (id, callback) => {
        const sql = "SELECT id, name, email, status, createdAt, updatedAt FROM users WHERE id = ?";
        db.query(sql, [id], callback);
    },

    // Create User
    create: (data, callback) => {
        const sql = "INSERT INTO users (name, email, password, status) VALUES (?, ?, ?, ?)";

        db.query(sql, [
            data.name,
            data.email,
            data.password,
            data.status
        ], callback);
    },

    // Update User
    update: (id, data, callback) => {
        const sql = "UPDATE users SET name = ?, email = ?, password = ?, status = ? WHERE id = ?";

        db.query(sql, [
            data.name,
            data.email,
            data.password,
            data.status,
            id
        ], callback);
    },

    // Delete User
    delete: (id, callback) => {
        const sql = "DELETE FROM users WHERE id = ?";
        db.query(sql, [id], callback);
    }

};

module.exports = User;