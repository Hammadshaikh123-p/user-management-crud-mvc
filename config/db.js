const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crud_db'
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed:", err.message);
        return;
    }

    console.log("Database Connected Successfully");
});

module.exports = db;