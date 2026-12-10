import { Elysia, t } from "elysia";
import { paginate, paginationQuery } from "../pagination";
import { getFilings } from "../services/filings/filings";
import { serviceError } from "./service-error";

const filing = t.Object({
  accessionNumber: t.String(),
  filingUrl: t.String(),
  filingDate: t.String(),
  reportDate: t.String(),
  form: t.String(),
});

export const companies = new Elysia({ prefix: "/companies" }).get(
  "/:ticker/filings",
  async ({ params, query, request, status }) => {
    const { sort, "filter[form]": form } = query;

    if (sort !== undefined && sort !== "filingDate" && sort !== "-filingDate") {
      return status(400, {
        errors: [
          { status: "400", title: "Sort must be filingDate or -filingDate" },
        ],
      });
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
      "filter[form]": t.Optional(
        t.String({
          description:
            "Match a full SEC form type, such as 10-K or 10-K/A, ignoring case.",
        }),
      ),
      sort: t.Optional(
        t.String({
          description:
            "Use filingDate for oldest first or -filingDate for newest first.",
        }),
      ),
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
        errors: t.Array(
          t.Object({ status: t.Literal("400"), title: t.String() }),
        ),
      }),
      404: serviceError,
      500: serviceError,
    },
    error({ code, error, status }) {
      if (
        code === "VALIDATION" &&
        error.type !== "params" &&
        error.type !== "response"
      ) {
        return status(400, {
          errors: [{ status: "400", title: "Invalid pagination query" }],
        });
      }
    },
  },
);
