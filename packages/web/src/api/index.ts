import type { RouterClient } from "@orpc/server";
import { createApp } from "./__core/app";
import { auth } from "./auth";
import { ping } from "./routes/ping";
import { catalog } from "./routes/catalog";
import { admin } from "./routes/admin";

// API features are oRPC procedures, one file per feature in ./routes/.
export const router = {
  ping,
  catalog,
  admin,
};

export type AppRouter = typeof router;
/** Typed client for the router — used by the web api client. */
export type AppRouterClient = RouterClient<AppRouter>;

const app = createApp(router);
app.on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw));

export default app;
