import { dirname, join } from "node:path";

const projectRoot = dirname(import.meta.dir);

export const pageRoutes = {
  "/": () => new Response(Bun.file(join(projectRoot, "public", "index.html"))),
};
