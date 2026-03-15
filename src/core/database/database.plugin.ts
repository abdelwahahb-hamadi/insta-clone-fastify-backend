import { FastifyInstance } from "fastify";
import { transactions } from "./database.transactions";

declare module "fastify" {
  interface FastifyInstance {
    transactions: typeof transactions;
  }
}