import express from "express";
import bookController from '../controller/book.controller.js';

const router = express.Router();

router.post('/book', bookController.addBook);
router.get('/book/:isbn', bookController.findBookByIsbn);
router.delete('/book/:isbn', bookController.removeBook);
router.patch('/book/:isbn/title/:title', bookController.updateBookTitle);
router.get('/books/author/:name', bookController.findBooksByAuthor);
router.get('/books/publisher/:name', bookController.findBooksByPublisher);


export default router;