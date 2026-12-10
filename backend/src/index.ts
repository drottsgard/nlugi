import { openapi } from "@elysia/openapi";
import { Elysia } from "elysia";
import { companies } from "./routes/companies";

const app = new Elysia()
  .use(openapi())
  .use(companies)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
