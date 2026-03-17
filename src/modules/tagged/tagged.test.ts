import Fastify from "fastify"
import { taggedRoutes } from "./tagged.routes"

describe("GET /tagged/grid", () => {
  it("should return a list of tagged posts with a 200 status code", async () => {
    const app = Fastify()

    const mockTaggedPosts = [
      {
        id: 1,
        img_url: "http://example.com/post1.jpg",
        caption: "Tagged post 1",
        tagged_by: "john_doe",
        created_at: "2026-03-17 10:00:00",
      },
      {
        id: 2,
        img_url: "http://example.com/post2.jpg",
        caption: "Tagged post 2",
        tagged_by: "jane_doe",
        created_at: "2026-03-17 11:00:00",
      },
    ]

    app.decorate("transactions", {
      posts: {
        create: jest.fn(),
        getAll: jest.fn(),
        getById: jest.fn(),
      },
      tagged: {
        getAll: jest.fn().mockReturnValue(mockTaggedPosts),
      },
    })

    app.register(taggedRoutes)

    const response = await app.inject({
      method: "GET",
      url: "/tagged/grid",
    })

    expect(response.statusCode).toBe(200)
    expect(JSON.parse(response.payload)).toEqual(mockTaggedPosts)
  })
})