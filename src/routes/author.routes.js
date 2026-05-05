import express from "express";
import authorController from '../controller/author.controller.js';

const router = express.Router();

router.get('/authors/book/:isbn', authorController.findBookAuthors);
router.delete('/author/:name', authorController.removeAuthor);

export default router;