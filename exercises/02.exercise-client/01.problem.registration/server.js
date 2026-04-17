import "./backend/db.js";
import { apiRoutes } from "./backend/api.js";
import { pageRoutes } from "./backend/routes.js";
import { join } from "node:path";

const projectRoot = import.meta.dir;

Bun.serve({
  port: Number(process.env.PORT ?? 3000),
  routes: {
    ...pageRoutes,
    ...apiRoutes,
  },
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/public/")) {
      const file = Bun.file(join(projectRoot, url.pathname.slice(1)));
      if (await file.exists()) return new Response(file);
    }
    return new Response("Not Found", { status: 404 });
  },
});

console.log(`Running at http://localhost:${process.env.PORT ?? 3000}`);
