import {sequelize} from "../config/database.js";
import authorService from "../services/author.service.js";

class AuthorController {
    async findBookAuthors(req, res) {
        try {
            const authors = await authorService.findBookAuthors(req.params.isbn);
            return res.status(200).json(authors);
        } catch(e) {
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Authors not found' : 'Failed to find authors'
            });
        }
    }

    async removeAuthor(req, res) {
        const t = await sequelize.transaction();
        try {
            const author = await authorService.removeAuthor(req.params.name, t);
            await t.commit();
            return res.json(author);
        } catch (e) {
            await t.rollback();
            console.log(`Error removing author:`, e);
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Author not found' : e.status === 400 ? 'Author has associated books' : 'Failed to remove author'
            });
        }

    }
}

export default new AuthorController();
