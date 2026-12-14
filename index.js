const express = require('express');
const path = require('path');
const methodOverride = require('method-override');

const app = express();

// Database Connection
require('./config/db');

// Import Routes
const apiRoutes = require('./routes/apiRoutes');
const userRoutes = require('./routes/userRoutes');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// EJS View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static Files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Home Route
app.get('/', (req, res) => {
    res.redirect('/users');
});

// JSON API Routes
app.use('/api/users', apiRoutes);

// EJS Frontend Routes
app.use('/users', userRoutes);

// 404 Error Handling
app.use((req, res) => {

    if (req.originalUrl.startsWith('/api/')) {
        return res.status(404).json({
            message: "Route Not Found"
        });
    }

    res.status(404).send("Page Not Found");

});

// Global Error Handling
app.use((err, req, res, next) => {

    console.error(err.message);

    const status = err.status || 500;
    const message = status === 400
        ? "Invalid Request"
        : "Internal Server Error";

    if (req.originalUrl.startsWith('/api/')) {
        return res.status(status).json({
            message: message
        });
    }

    res.status(status).send(message);

});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});