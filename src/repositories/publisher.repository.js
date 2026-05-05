import {Author, Book} from "../model/index.js";

class PublisherRepository {
    async findPublishersByAuthor(authorname) {
        return await Book.aggregate('publisher', 'DISTINCT', {
            plain: false,
            include: {
                model: Author,
                as: 'authors',
                where: {name: authorname},
                through: {
                    attributes: []
                }
            }
        })
    }
}

export default new PublisherRepository();