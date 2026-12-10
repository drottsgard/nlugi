import { openapi } from "@elysia/openapi";
import { Elysia } from "elysia";
import { companies } from "./routes/companies";
import { filings } from "./routes/filings";

const app = new Elysia()
  .use(openapi())
  .use(companies)
  .use(filings)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
