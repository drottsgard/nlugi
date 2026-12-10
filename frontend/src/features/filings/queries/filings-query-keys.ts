import type { FilingsParams } from "../services/filings";

export const filingsQueryKeys = {
  all: () => ["filings"] as const,
  list: ({ ticker, page, sort, form }: FilingsParams) =>
    [...filingsQueryKeys.all(), "list", ticker, page, sort, form] as const,
};
