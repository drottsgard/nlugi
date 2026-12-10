import { Elysia, t } from "elysia";
import { getSummary } from "../services/filings/filings";
import { serviceError } from "./service-error";

export const filings = new Elysia({ prefix: "/filings" }).get(
  "/summary",
  async ({ query, status }) => {
    const response = await getSummary(
      query.ticker.map((ticker) => ticker.toUpperCase()),
    );
    if ("error" in response) {
      return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
    }
    return response.result;
  },
  {
    query: t.Object({
      ticker: t.Array(t.String({ minLength: 1 }), {
        minItems: 1,
        description:
          "Repeat the ticker query parameter for each company, e.g. ?ticker=SPOT&ticker=AAPL.",
      }),
    }),
    response: {
      200: t.Array(
        t.Object({
          ticker: t.String(),
          last10KReportDate: t.Nullable(t.String({ format: "date-time" }), {
            description:
              "Latest reporting period end date among all returned 10-K filings, at midnight UTC, or null if unavailable.",
          }),
          forms: t.Array(t.Object({ form: t.String(), amount: t.Integer() })),
        }),
      ),
      404: serviceError,
      500: serviceError,
    },
  },
);
