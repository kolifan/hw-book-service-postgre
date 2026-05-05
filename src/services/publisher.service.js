import authorRepository from "../repositories/author.repository.js";
import publisherRepository from "../repositories/publisher.repository.js";

class PublisherService {
    async findPublishersByAuthor(name) {
        const author = await authorRepository.findAuthorByPK(name);
        if (!author) {
            const error = new Error(`Author with name ${name} not found`);
            error.status = 404;
            throw error;
        }
        return await publisherRepository.findPublishersByAuthor(name);
    }
}

export default new PublisherService();