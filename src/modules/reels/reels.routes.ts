import { FastifyInstance } from "fastify";

export async function reelsRoutes(app: FastifyInstance) {
  app.get("/reels/grid", async () => {
    const reels = app.transactions.reels.getAll();
    return reels;
  });
}