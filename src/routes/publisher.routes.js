import express from "express";
import publisherController from "../controller/publisher.controller.js";

const router = express.Router();

router.get('/publishers/author/:name', publisherController.findPublishersByAuthor);

export default router;