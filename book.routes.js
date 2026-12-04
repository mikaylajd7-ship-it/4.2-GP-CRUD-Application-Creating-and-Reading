const express = require('express');
const bookRoute = express.Router();
const Book = require('../model/Book');

// Read all books.
bookRoute.route('/').get(async (req, res) => {
  try {
    const books = await Book.find().sort({ updated_date: -1 });
    res.status(200).json(books);
  } catch (error) {
    console.error(`Could not get books: ${error}`);
    res.status(500).json({ message: 'Could not retrieve books.' });
  }
});

// Create a new book.
bookRoute.route('/add-book').post(async (req, res) => {
  try {
    const { isbn, title, author, description, published_year, publisher } = req.body;
    if (![isbn, title, author, description, published_year, publisher].every(value =>
      typeof value === 'string' && value.trim().length > 0)) {
      return res.status(400).json({ message: 'All book fields are required.' });
    }
    if (!/^\d{4}$/.test(published_year.trim())) {
      return res.status(400).json({ message: 'Published year must be four digits.' });
    }
    const newBook = await Book.create({
      isbn: isbn.trim(), title: title.trim(), author: author.trim(),
      description: description.trim(), published_year: published_year.trim(),
      publisher: publisher.trim()
    });
    console.log('Book added successfully.');
    return res.status(201).json(newBook);
  } catch (error) {
    console.error(`Could not save book: ${error}`);
    return res.status(500).json({ message: 'Could not save the book.' });
  }
});

module.exports = bookRoute;
