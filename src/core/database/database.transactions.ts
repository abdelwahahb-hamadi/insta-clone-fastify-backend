import type { Database } from "better-sqlite3"
import type { CreatePostDto } from "../../modules/posts/posts.types"

const createTransactionHelpers = (db: Database) => {
  const statements = {
    getPostById: db.prepare("SELECT * FROM posts WHERE id = ?"),
    getAllPosts: db.prepare("SELECT * FROM posts"),
    createPost: db.prepare(
      "INSERT INTO posts (img_url, caption) VALUES (@img_url, @caption) RETURNING *"
    ),
    getAllTaggedPosts: db.prepare("SELECT * FROM tagged_posts"),
  }

  const posts = {
    getById: (id: number) => {
      return statements.getPostById.get(id)
    },
    getAll: () => {
      return statements.getAllPosts.all()
    },
    create: (data: CreatePostDto) => {
      return statements.createPost.get(data)
    },
  }

  const tagged = {
    getAll: () => {
      return statements.getAllTaggedPosts.all()
    },
  }

  return {
    posts,
    tagged,
  }
}

export type TransactionHelpers = ReturnType<typeof createTransactionHelpers>

export { createTransactionHelpers }