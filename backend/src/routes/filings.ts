import { Elysia, t } from "elysia";
import { getFilings } from "../services/filings/getFilings";

export const filings = new Elysia().get(
  "/companies/:ticker/filings",
  async ({ params, status }) => {
    const response = await getFilings(params.ticker);

    if ("error" in response) {
      return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
    }

    return { data: response.result };
  },
  {
    params: t.Object({
      ticker: t.String({ minLength: 1 })
    })
  }
);
