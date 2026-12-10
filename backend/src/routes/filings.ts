import { Elysia, t } from "elysia";
import { paginate, paginationQuery } from "../pagination";
import { getFilings } from "../services/filings/getFilings";

export const filings = new Elysia().get(
  "/companies/:ticker/filings",
  async ({ params, query, request, status }) => {
    const response = await getFilings(params.ticker);

    if ("error" in response) {
      return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
    }

    return paginate(response.result, query, request.url);
  },
  {
    params: t.Object({
      ticker: t.String({ minLength: 1 }),
    }),
    query: paginationQuery,
    error({ code, error, status }) {
      if (code === "VALIDATION" && error.type !== "params") {
        return status(400, { errors: [{ status: "400", title: "Invalid pagination query" }] });
      }
    },
  }
);
