import type { FastifyInstance } from "fastify"
import type { CreatePostDto } from "./posts.types"

const postsService = (fastify: FastifyInstance) => {
  return {
    create: async (data: CreatePostDto) => {
      fastify.log.info("Creating a new post")

      const post = fastify.transactions.posts.create(data)

      return post
    },

    getAll: async () => {
      fastify.log.info("Getting all posts")

      const posts = fastify.transactions.posts.getAll()

      return posts
    },
  }
}

export { postsService }