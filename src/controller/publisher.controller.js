import publisherService from "../services/publisher.service.js";

class PublisherController {
    async findPublishersByAuthor(req, res){
        try {
            const publishers = await publisherService.findPublishersByAuthor(req.params.name);
            return res.json(publishers.map(p => p.DISTINCT));
        } catch(e) {
            return res.status(e.status || 500).send({
                error: e.message,
                message: e.status === 404 ? 'Author not found' : 'Failed to find publishers'
            });
        }
    }
}

export default new PublisherController();
