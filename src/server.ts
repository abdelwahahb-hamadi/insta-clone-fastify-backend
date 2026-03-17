import Fastify from "fastify"
import { databasePlugin } from "./core/database/database.plugin"
import { postsRoutes } from "./modules/posts/posts.routes"
import { taggedRoutes } from "./modules/tagged/tagged.routes"

const server = Fastify({
  logger: true,
})

server.register(databasePlugin)
server.register(postsRoutes)
server.register(taggedRoutes)

const start = async () => {
  try {
    await server.listen({ port: 3000 })
    console.log("🚀 Server is now listening on http://127.0.0.1:3000")
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
}

start()