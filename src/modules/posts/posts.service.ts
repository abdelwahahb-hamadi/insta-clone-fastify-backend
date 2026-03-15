import { FastifyInstance } from "fastify";

export function getAllPosts(app: FastifyInstance) {
  return app.transactions.posts.getAll();
}

export function createPost(app: FastifyInstance, data: any) {
  return app.transactions.posts.create(data);
}