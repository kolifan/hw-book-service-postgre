import {Author} from "../model/index.js";
import {sequelize} from "../config/database.js";
import bookRepository from "../repositories/book.repository.js";

const includeAuthors = () => [
    {
        model: Author,
        as: 'authors',
        attributes: {
            include: ['name', [sequelize.col('birth_date'), 'birthDate']],
            exclude: ['birth_date']
        },
        through: {
            attributes: []
        }
    }
];

class BookService {

    async addBook(isbn, title, authors, publisher, t) {
        const existingBook = await bookRepository.findBookByPk(isbn, t);
        if (existingBook) {
            const error = new Error(`Book with ISBN ${isbn} already exists`);
            error.status = 409;
            throw error;
        }
        await bookRepository.findOrCreatePublisher(publisher, t);
        const authorRecords = [];
        for (const author of authors) {
            let authorRecord = await Author.findByPk(author.name, {transaction: t});
            if (!authorRecord) {
                authorRecord = await Author.create({
                    name: author.name,
                    birth_date: new Date(author.birthDate)
                }, {transaction: t});
            }
            authorRecords.push(authorRecord);
        }
        return bookRepository.addBook(isbn, title, publisher, authorRecords, t);
    }

    async findBookByIsbn(isbn) {
        const book = await bookRepository.findBookWithAuthorsByIsbn(isbn, includeAuthors());
        if (book) {
            return book;
        } else {
            const error = new Error(`Book with ISBN ${isbn} not found`);
            error.status = 404;
            throw error;
        }
    }

    async removeBook(isbn, t) {
        const book = await bookRepository.findBookWithAuthorsByIsbn(isbn, includeAuthors(), t);
        if (book) {
            return bookRepository.removeBook(book, t);
        } else {
            const error = new Error(`Book with ISBN ${isbn} not found`);
            error.status = 404;
            throw error;
        }
    }

    async updateBookTitle(isbn, newtitle, t) {
        const book = await bookRepository.findBookWithAuthorsByIsbn(isbn, includeAuthors(), t);
        if (book) {
            return bookRepository.updateBookTitle(book, newtitle, t);
        } else {
            const error = new Error(`Book with ISBN ${isbn} not found`);
            error.status = 404;
            throw error;
        }
    }

    async findBooksByAuthor(authorname) {
        const author = await bookRepository.findAuthorByName(authorname);
        if (!author) {
            const error = new Error(`Author with name ${authorname} not found`);
            error.status = 404;
            throw error;
        }
        return bookRepository.findBooksByAuthor(author, includeAuthors());
    }

    async findBooksByPublisher(pubname) {
        const publisher = await bookRepository.findPublisherByName(pubname);
        if(!publisher) {
            const error = new Error(`Publisher with name ${pubname} not found`);
            error.status = 404;
            throw error;
        }
        return bookRepository.findBooksByPublisher(pubname, includeAuthors());
    }
}

export default new BookService();