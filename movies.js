const express = require('express');
const router = express.Router();

const Movie = require('../models/Movie');

// SHOW ALL MOVIES
router.get('/', async (req, res) => {
    const movies = await Movie.find();
    res.render('movies/index', { movies });
});

// ADD FORM
router.get('/new', (req, res) => {
    res.render('movies/new', { errors: [] });
});

// ADD MOVIE
router.post('/new', async (req, res) => {
    const { name, description, year, genres, rating } = req.body;

    let errors = [];

    if (!name || !description || !year || !genres || !rating) {
        errors.push("All fields are required");
    }

    if (errors.length > 0) {
        return res.render('movies/new', { errors });
    }

    await Movie.create({
        name,
        description,
        year,
        genres,
        rating
    });

    res.redirect('/movies');
});

module.exports = router; 