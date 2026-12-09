import { Elysia, t } from "elysia";
import { getFilings } from "../services/filings/getFilings";

export const filings = new Elysia().get(
  "/companies/:ticker/filings",
  ({ params }) => getFilings(params.ticker),
  {
    params: t.Object({
      ticker: t.String({ minLength: 1 })
    })
  }
);
