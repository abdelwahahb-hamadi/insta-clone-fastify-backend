import { z } from "zod"

const createPostDtoSchema = z.object({
  img_url: z.string().url(),
  caption: z.string().nullable().optional(),
})

const postSchema = z.object({
  id: z.number(),
  img_url: z.string().url(),
  caption: z.string().nullable(),
  created_at: z.string(),
})

const postsSchema = z.array(postSchema)

type CreatePostDto = z.infer<typeof createPostDtoSchema>
type Post = z.infer<typeof postSchema>

export { createPostDtoSchema, postSchema, postsSchema, CreatePostDto, Post }