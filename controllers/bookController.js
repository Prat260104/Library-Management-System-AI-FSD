const Book = require('../models/bookModel');

// @desc    Create a new book
// @route   POST /books
// @access  Public
const createBook = async (req, res, next) => {
  try {
    // Extract book data from request body
    const bookData = req.body;

    // Create new book in database
    const book = await Book.create(bookData);

    // Return 201 status with created book (including _id)
    res.status(201).json(book);
  } catch (error) {
    // Pass errors to global error handler
    next(error);
  }
};

// @desc    Get all books
// @route   GET /books
// @access  Public
const getAllBooks = async (req, res, next) => {
  try {
    // Retrieve all books from database
    const books = await Book.find();

    // Return 200 status with array of books
    res.status(200).json(books);
  } catch (error) {
    // Pass errors to global error handler
    next(error);
  }
};

// @desc    Get book by ID
// @route   GET /books/:id
// @access  Public
const getBookById = async (req, res, next) => {
  try {
    // Extract book ID from request parameters
    const bookId = req.params.id;

    // Find book by ID in database
    const book = await Book.findById(bookId);

    // If book not found, return 404 error
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Return 200 status with book data
    res.status(200).json(book);
  } catch (error) {
    // Pass errors to global error handler
    next(error);
  }
};

// @desc    Update book by ID
// @route   PUT /books/:id
// @access  Public
const updateBook = async (req, res, next) => {
  try {
    // Extract book ID from request parameters
    const bookId = req.params.id;

    // Extract update data from request body
    const updateData = req.body;

    // Update book using findByIdAndUpdate with options
    const book = await Book.findByIdAndUpdate(
      bookId,
      updateData,
      { new: true, runValidators: true }
    );

    // If book not found, return 404 error
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Return 200 status with updated book data
    res.status(200).json(book);
  } catch (error) {
    // Pass errors to global error handler
    next(error);
  }
};

// @desc    Delete book by ID
// @route   DELETE /books/:id
// @access  Public
const deleteBook = async (req, res, next) => {
  try {
    // Extract book ID from request parameters
    const bookId = req.params.id;

    // Delete book using findByIdAndDelete
    const book = await Book.findByIdAndDelete(bookId);

    // If book not found, return 404 error
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Return 200 status with success message
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    // Pass errors to global error handler
    next(error);
  }
};

// @desc    Search books by title or author
// @route   GET /books/search
// @access  Public
const searchBooks = async (req, res, next) => {
  try {
    // Extract title and author from query parameters
    const { title, author } = req.query;

    // Build search query
    let searchQuery = {};

    if (title && author) {
      // Both parameters provided - use $and logic
      searchQuery = {
        $and: [
          { title: { $regex: title, $options: 'i' } },
          { author: { $regex: author, $options: 'i' } }
        ]
      };
    } else if (title) {
      // Only title parameter provided
      searchQuery = { title: { $regex: title, $options: 'i' } };
    } else if (author) {
      // Only author parameter provided
      searchQuery = { author: { $regex: author, $options: 'i' } };
    }

    // Execute search using Book.find()
    const books = await Book.find(searchQuery);

    // Return 200 status with array of matching books (empty array if no matches)
    res.status(200).json(books);
  } catch (error) {
    // Pass errors to global error handler
    next(error);
  }
};


module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
};
