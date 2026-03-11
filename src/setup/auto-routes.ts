import { promises as fs } from "node:fs";
import path from "node:path";
import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";

async function load(app: FastifyInstance, dir: string) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      await load(app, full);
      continue;
    }
    if (!/\.(route|routes)\.(ts|js)$/.test(e.name)) continue;
    const mod = require(full);
    const plugin = mod.default ?? mod;
    if (typeof plugin === "function") {
      await app.register(plugin);
    }
  }
}

export default fp(async (app) => {
  const routesDir = path.join(__dirname, "..", "modules");
  await load(app, routesDir);
});
