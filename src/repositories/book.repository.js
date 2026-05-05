import {Author, Book, Publisher} from "../model/index.js";

class BookRepository {
    async addBook(isbn, title, publisher, authorRecords, t) {
        const book = await Book.create({isbn, title, publisher}, {transaction: t});
        await book.setAuthors(authorRecords, {transaction: t});
        return book;
    }

    async removeBook(book, t) {
        return await book.destroy({transaction: t});
    }

    async updateBookTitle(book, newtitle, t) {
        return await book.update({title: newtitle}, {transaction: t});
    }

    async findBooksByAuthor(author, includeAuthors = null, t = null) {
        const options = {
            joinTableAttributes: []
        };
        if (includeAuthors) {
            options.include = includeAuthors;
        }
        if (t) {
            options.transaction = t;
        }
        return author.getBooks(options);
    }

    async findBooksByPublisher(pubname, includeAuthors) {
        return await Book.findAll({
            where: {
                publisher: pubname
            },
            include: includeAuthors
        });
    }

    async findBookByPk(isbn, t = null) {
        const options = {};
        if (t) {
            options.transaction = t;
        }
        return Book.findByPk(isbn, options);
    }

    async findAuthorByName(authorname) {
        return Author.findByPk(authorname);
    }

    async findPublisherByName(pubname, t = null) {
        const options = {};
        if (t) {
            options.transaction = t;
        }
        return Publisher.findByPk(pubname, options);
    }

    async findBookWithAuthorsByIsbn(isbn, includeAuthors, t = null) {
        const options = {
            include: includeAuthors
        };
        if (t) {
            options.transaction = t;
        }
        return Book.findByPk(isbn, options);
    }

    async findOrCreatePublisher(pubname, t) {
        let publisher = await this.findPublisherByName(pubname, t);
        if (!publisher) {
            publisher = await Publisher.create(
                { publisher_name: pubname },
                { transaction: t }
            );
        }
        return publisher;
    }
}

export default new BookRepository();