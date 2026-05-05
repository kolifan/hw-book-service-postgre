import {Author} from "../model/index.js";

class AuthorRepository {
    async findBookAuthors(book, options) {
        return await book.getAuthors(options);
    }

    async removeAuthor(author, t) {
        return await author.destroy({transaction: t});
    }

    async findAuthorByPK(name, options = {}, t = null) {
        const finalOptions = {...options};
        if (t) {
            finalOptions.transaction = t;
        }
        return Author.findByPk(name, finalOptions);
    }
}

export default new AuthorRepository();