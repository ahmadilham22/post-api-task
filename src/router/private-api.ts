import express from 'express';
import { UserController } from '../controller/user-controller';
import { AuthController } from '../controller/auth-controller';
import { authMiddleware } from '../middleware/auth-middleware';
import { PostController } from '../controller/post-controller';

const privateApi = express.Router();

privateApi.post('/api/auth/logout', authMiddleware, AuthController.logout);

privateApi.get('/api/posts', authMiddleware, PostController.get);
privateApi.post('/api/posts', authMiddleware, PostController.create);
privateApi.get('/api/posts/:id', authMiddleware, PostController.getById);
privateApi.delete('/api/posts/:id', authMiddleware, PostController.remove);
privateApi.put('/api/posts/:id', authMiddleware, PostController.update);

export default privateApi;
