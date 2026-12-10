import { openapi } from "@elysia/openapi";
import { Elysia } from "elysia";
import { filings } from "./routes/filings";

const app = new Elysia()
  .use(openapi())
  .use(filings)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
