import { Post } from '@prisma/client';

export type TPostWrite = Omit<Post, 'id' | 'createdAt' | 'updatedAt'>;
export type TPostRead = Post;
