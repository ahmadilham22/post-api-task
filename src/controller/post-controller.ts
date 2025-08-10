import { Request, Response, NextFunction } from 'express';
import { TPostRead, TPostWrite } from '../dto/post-dto';
import { PostService } from '../service/post-service';

export class PostController {
  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const result: TPostRead[] = await PostService.listPost();
      res.status(200).json({
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      const userId = req.user!.id;

      const result = await PostService.create(data, userId);
      res.status(200).json({
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);

      const result = await PostService.getById(id);
      res.status(200).json({
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getByAuthorId(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.id;

      const result = await PostService.getById(userId);
      res.status(200).json({
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const authorId = req.user?.id;
      await PostService.remove(id, authorId);
      res.status(200).json({
        message: 'Success remove data',
      });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const authorId = req.user?.id;
      const post: TPostWrite = req.body;
      const result = await PostService.updatePost(post, id, authorId);
      res.status(200).json({
        message: 'Success update data',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}
