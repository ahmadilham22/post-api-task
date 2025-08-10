import { prismaClient } from '../application/database';
import { TPostRead, TPostWrite } from '../dto/post-dto';
import { ResponseError } from '../error/response-error';
import { createPostValidation } from '../validation/post-valdiation';
import { Validation } from '../validation/validation';

export class PostService {
  static async create(post: TPostWrite, authorId: number): Promise<TPostRead> {
    const postValidated = Validation.validate(createPostValidation, post);

    const { authorId: _ignored, ...postDataWithoutUserId } = postValidated;

    const result = await prismaClient.post.create({
      data: {
        ...postDataWithoutUserId,
        user: {
          connect: { id: authorId },
        },
      },
    });

    return result;
  }

  static async listPost(): Promise<TPostRead[]> {
    const result = await prismaClient.post.findMany();

    return result;
  }
  static async getById(id: number): Promise<TPostRead> {
    const result = await prismaClient.post.findUnique({
      where: {
        id: id,
      },
    });

    if (!result) {
      throw new ResponseError(404, 'Job not found');
    }

    return result;
  }

  static async getByAuthorId(authorId: number): Promise<TPostRead[]> {
    const result = await prismaClient.post.findMany({
      where: {
        authorId: authorId,
      },
    });

    if (!result) {
      throw new ResponseError(404, 'Job not found');
    }

    return result;
  }

  static async updatePost(post: TPostWrite, id: number, authorId: number) {
    const postValidated = Validation.validate(createPostValidation, post);

    const postExist = await this.getById(id);

    console.log(postExist.authorId);
    console.log(authorId);

    if (postExist.authorId !== authorId) {
      throw new ResponseError(400, 'Cannot Update Post author id not match');
    }

    return prismaClient.post.update({
      where: {
        id: id,
      },
      data: postValidated,
    });
  }

  static async remove(id: number, authorId: number) {
    const postExist = await this.getById(id);

    if (postExist.authorId !== authorId) {
      throw new ResponseError(400, 'Cannot Delete Post');
    }

    await prismaClient.post.delete({
      where: {
        id: id,
      },
    });
  }
}
