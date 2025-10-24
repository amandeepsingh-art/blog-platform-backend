import express from 'express';
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
} from '../modules/post/post.controller.js';

const router = express.Router();

// Routes
router.route('/')
  .get(getAllPosts)      // GET /api/posts
  .post(createPost);     // POST /api/posts

router.route('/:id')
  .get(getPostById)      // GET /api/posts/:id
  .put(updatePost)       // PUT /api/posts/:id
  .delete(deletePost);   // DELETE /api/posts/:id

export default router;
