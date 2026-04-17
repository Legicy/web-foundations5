import { createPost, deletePost, getAllPosts, likePost } from "./db.js";

async function parseBody(req) {
  const contentType = req.headers.get("Content-Type") ?? "";
  if (contentType.includes("application/json")) {
    return await req.json();
  }
  const form = await req.formData();
  return Object.fromEntries(form.entries());
}

export const apiRoutes = {
  "/api/posts": {
    GET: () => {
      // TODO: return all posts as JSON with shape: { posts: [...] }.
      return Response.json(
        { error: "Not implemented yet. Build GET /api/posts." },
        { status: 501 }
      );
    },
    POST: async (req) => {
      // TODO: parse the request body and save a post.
      // Validate content is non-empty and <= 500 chars.
      return Response.json(
        { error: "Not implemented yet. Build POST /api/posts." },
        { status: 501 }
      );
    },
  },
  "/api/posts/:id/like": {
    POST: (req) => {
      const postId = Number(req.params.id);
      if (!Number.isInteger(postId)) {
        return Response.json({ error: "Invalid post id" }, { status: 400 });
      }
      const changed = likePost(postId);
      if (!changed) {
        return Response.json({ error: "Post not found" }, { status: 404 });
      }
      return Response.json({ ok: true });
    },
  },
  "/api/posts/:id": {
    DELETE: (req) => {
      const postId = Number(req.params.id);
      if (!Number.isInteger(postId)) {
        return Response.json({ error: "Invalid post id" }, { status: 400 });
      }
      const changed = deletePost(postId);
      if (!changed) {
        return Response.json({ error: "Post not found" }, { status: 404 });
      }
      return Response.json({ ok: true });
    },
  },
};
