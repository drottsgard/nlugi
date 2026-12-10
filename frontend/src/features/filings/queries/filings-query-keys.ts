import type { FilingSort } from "../services/filings";

export const filingsQueryKeys = {
  all: () => ["filings"] as const,
  list: (ticker: string, page: number, sort: FilingSort) =>
    [...filingsQueryKeys.all(), "list", ticker, page, sort] as const,
};
