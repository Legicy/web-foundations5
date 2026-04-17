import "../01.solution.api-posts/backend/db.js";
import { apiRoutes } from "./backend/api.js";
import { pageRoutes } from "../01.solution.api-posts/backend/routes.js";
import { join } from "node:path";

const projectRoot = import.meta.dir;
const uiRoot = join(projectRoot, "..", "01.solution.api-posts");

Bun.serve({
  port: Number(process.env.PORT ?? 3000),
  routes: { ...pageRoutes, ...apiRoutes },
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/public/")) {
      const file = Bun.file(join(uiRoot, url.pathname.slice(1)));
      if (await file.exists()) return new Response(file);
    }
    return new Response("Not Found", { status: 404 });
  },
});
