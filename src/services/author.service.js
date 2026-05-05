import bookRepository from "../repositories/book.repository.js";
import authorRepository from "../repositories/author.repository.js";
import {sequelize} from "../config/database.js";

const options = {
    joinTableAttributes: [],
        attributes: {
        include: ['name', [sequelize.col('birth_date'), 'birthDate']],
            exclude: ['birth_date']
    }
}

class AuthorService {
    async findBookAuthors(isbn) {
        const book = await bookRepository.findBookByPk(isbn);
        if (!book) {
            const error = new Error(`Book with ISBN ${isbn} not found`);
            error.status = 404;
            throw error;
        }
        return await authorRepository.findBookAuthors(book, options);
    }

    async removeAuthor(name, t) {
        const author = await authorRepository.findAuthorByPK(name, options, t);
        if (!author) {
            const error = new Error(`Author with name ${name} not found`);
            error.status = 404;
            throw error;
        }
        const authorBooks = await bookRepository.findBooksByAuthor(author, null, t);
        if (authorBooks.length > 0) {
            const error = new Error(`Author ${name} has books associated with them`);
            error.status = 400;
            throw error;
        }
        await authorRepository.removeAuthor(author, t);
        return author;
    }
}

export default new AuthorService();