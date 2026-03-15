import { FastifyInstance } from "fastify";
import { Reel } from "./reels.types";

export function getAllReels(app: FastifyInstance): Reel[] {
  return app.transactions.reels.getAll();
}