import { Elysia, t } from "elysia";
import { paginate, paginationQuery } from "../pagination";
import { getFilings, getSummary } from "../services/filings/filings"

const serviceError = t.Object({
  error: t.Object({ message: t.String(), type: t.String() }),
});

const filing = t.Object({
  accessionNumber: t.String(),
  filingUrl: t.String(),
  filingDate: t.String(),
  reportDate: t.String(),
  form: t.String(),
});

export const companies = new Elysia({ prefix: "/companies" })
  .get(
    "/summary",
    async ({ query, status }) => {
      const response = await getSummary(query.ticker.map((ticker) => ticker.toUpperCase()));
      if ("error" in response) {
        return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
      }
      return response.result;
    },
    {
      query: t.Object({
        ticker: t.Array(t.String({ minLength: 1 }), {
          minItems: 1,
          description: "Repeat the ticker query parameter for each company, e.g. ?ticker=SPOT&ticker=AAPL.",
        }),
      }),
      response: {
        200: t.Array(t.Object({
          ticker: t.String(),
          last10KReportDate: t.Nullable(t.String({ format: "date-time" }), {
            description: "Latest reporting period end date among 10-Ks filed in the last 12 months, at midnight UTC, or null if unavailable.",
          }),
          forms: t.Array(t.Object({ form: t.String(), amount: t.Integer() })),
        })),
        404: serviceError,
        500: serviceError,
      },
    }
  ).get(
    "/:ticker/filings",
    async ({ params, query, request, status }) => {
      const { sort, "filter[form]": form } = query;

      if (sort !== undefined && sort !== "filingDate" && sort !== "-filingDate") {
        return status(400, { errors: [{ status: "400", title: "Sort must be filingDate or -filingDate" }] });
      }

      const response = await getFilings(params.ticker.toUpperCase(), sort, form);

      if ("error" in response) {
        return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
      }

      return paginate(response.result, query, request.url);
    },
    {
      params: t.Object({
        ticker: t.String({ minLength: 1 }),
      }),
      query: t.Object({
        ...paginationQuery.properties,
        "filter[form]": t.Optional(t.String({
          description: "Match a full SEC form type, such as 10-K or 10-K/A, ignoring case.",
        })),
        sort: t.Optional(t.String({
          description: "Use filingDate for oldest first or -filingDate for newest first.",
        })),
      }),
      response: {
        200: t.Object({
          data: t.Array(filing),
          links: t.Object({
            self: t.String(),
            first: t.String(),
            last: t.String(),
            prev: t.Nullable(t.String()),
            next: t.Nullable(t.String()),
          }),
        }),
        400: t.Object({
          errors: t.Array(t.Object({ status: t.Literal("400"), title: t.String() })),
        }),
        404: serviceError,
        500: serviceError,
      },
      error({ code, error, status }) {
        if (code === "VALIDATION" && error.type !== "params" && error.type !== "response") {
          return status(400, { errors: [{ status: "400", title: "Invalid pagination query" }] });
        }
      },
    }
  );
