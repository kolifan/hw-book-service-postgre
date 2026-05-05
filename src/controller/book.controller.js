import {sequelize} from "../config/database.js";
import bookService from "../services/book.service.js";

class BookController {
    async addBook(req, res) {
        const t = await sequelize.transaction();
        try {
            const {isbn, title, authors, publisher} = req.body;
            await bookService.addBook(isbn, title, authors, publisher, t);
            await t.commit();
            return res.status(201).send({message: `Book with ISBN ${isbn} added successfully`});
        } catch (e) {
            await t.rollback();
            console.log(`Error adding book:`, e);
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 409 ? 'Book already exists' : 'Failed to add book'
            });
        }
    }

    async findBookByIsbn(req, res) {
        try {
            const book = await bookService.findBookByIsbn(req.params.isbn);
            return res.json(book);
        } catch (e) {
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Book not found' : 'Failed to find book'
            });
        }
    }

    async removeBook(req, res) {
        const t = await sequelize.transaction();
        try {
            const book = await bookService.removeBook(req.params.isbn, t);
            await t.commit();
            return res.json(book);
        } catch (e) {
            await t.rollback();
            console.log(`Error removing book:`, e);
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Book not found' : 'Failed to remove book'
            });
        }
    }

    async updateBookTitle(req, res) {
        const t = await sequelize.transaction();
        try {
            const book = await bookService.updateBookTitle(req.params.isbn, req.params.title, t);
            await t.commit();
            return res.json(book);
        } catch (e) {
            await t.rollback();
            console.log(`Error updating book title:`, e);
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Book not found' : 'Failed to update book title'
            });
        }
    }

    async findBooksByAuthor(req, res) {
        try {
            const books = await bookService.findBooksByAuthor(req.params.name);
            return res.json(books);
        } catch (e) {
            console.log(`Error finding books by author:`, e);
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Author not found' : 'Failed to find books by author'
            });
        }
    }

    async findBooksByPublisher(req, res) {
        try {
            const books = await bookService.findBooksByPublisher(req.params.name);
            return res.json(books);
        } catch (e) {
            console.log(`Error finding books by publisher:`, e);
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Publisher not found' : 'Failed to find books by publisher'
            });
        }
    }
}

export default new BookController();