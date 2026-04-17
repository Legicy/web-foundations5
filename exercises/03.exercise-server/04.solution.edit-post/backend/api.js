import {
  createPost,
  deletePost,
  getAllPosts,
  likePost,
  updatePost,
} from "../../01.solution.api-posts/backend/db.js";

async function parseBody(req) {
  const contentType = req.headers.get("Content-Type") ?? "";
  if (contentType.includes("application/json")) return await req.json();
  const form = await req.formData();
  return Object.fromEntries(form.entries());
}

export const apiRoutes = {
  "/api/posts": {
    GET: () => Response.json({ posts: getAllPosts() }),
    POST: async (req) => {
      const body = await parseBody(req);
      const content = String(body.content ?? "").trim();
      if (!content) return Response.json({ error: "Content is required" }, { status: 400 });
      if (content.length > 500) {
        return Response.json({ error: "Content is too long" }, { status: 400 });
      }
      createPost(content);
      return Response.json({ ok: true }, { status: 201 });
    },
  },
  "/api/posts/:id/like": {
    POST: (req) => {
      const postId = Number(req.params.id);
      if (!Number.isInteger(postId)) {
        return Response.json({ error: "Invalid post id" }, { status: 400 });
      }
      const changed = likePost(postId);
      if (!changed) return Response.json({ error: "Post not found" }, { status: 404 });
      return Response.json({ ok: true });
    },
  },
  "/api/posts/:id": {
    PATCH: async (req) => {
      const postId = Number(req.params.id);
      if (!Number.isInteger(postId)) {
        return Response.json({ error: "Invalid post id" }, { status: 400 });
      }
      const body = await parseBody(req);
      const content = String(body.content ?? "").trim();
      if (!content) return Response.json({ error: "Content is required" }, { status: 400 });
      if (content.length > 500) {
        return Response.json({ error: "Content is too long" }, { status: 400 });
      }
      const changed = updatePost(postId, content);
      if (!changed) return Response.json({ error: "Post not found" }, { status: 404 });
      return Response.json({ ok: true });
    },
    DELETE: (req) => {
      const postId = Number(req.params.id);
      if (!Number.isInteger(postId)) {
        return Response.json({ error: "Invalid post id" }, { status: 400 });
      }
      const changed = deletePost(postId);
      if (!changed) return Response.json({ error: "Post not found" }, { status: 404 });
      return Response.json({ ok: true });
    },
  },
};
