const express = require('express');
const router = express.Router();

// Import all controller functions
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
} = require('../controllers/bookController');

// @route   POST /books
// @desc    Create a new book
// @access  Public
router.post('/', createBook);

// @route   GET /books/search
// @desc    Search books by title or author
// @access  Public
// CRITICAL: This route MUST be before /:id to avoid treating "search" as an ID
router.get('/search', searchBooks);

// @route   GET /books
// @desc    Get all books
// @access  Public
router.get('/', getAllBooks);

// @route   GET /books/:id
// @desc    Get book by ID
// @access  Public
router.get('/:id', getBookById);

// @route   PUT /books/:id
// @desc    Update book by ID
// @access  Public
router.put('/:id', updateBook);

// @route   DELETE /books/:id
// @desc    Delete book by ID
// @access  Public
router.delete('/:id', deleteBook);

module.exports = router;
