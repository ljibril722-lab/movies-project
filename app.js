require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// ROUTES
const movieRoutes = require('./routes/movies');
app.use('/movies', movieRoutes);

// HOME
app.get('/', (req, res) => {
    res.redirect('/movies');
});

// DB CONNECTION
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// SERVER
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});