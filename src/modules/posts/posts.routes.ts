import { FastifyInstance } from "fastify";

export async function postsRoutes(app: FastifyInstance) {
  app.get("/posts", async () => {
    const posts = app.transactions.posts.getAll();
    return posts;
  });

  app.post("/posts", async (request) => {
    const post = app.transactions.posts.create(request.body);
    return post;
  });
}