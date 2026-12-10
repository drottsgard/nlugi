export const filingsQueryKeys = {
  all: () => ["filings"] as const,
  list: (ticker: string, page: number) =>
    [...filingsQueryKeys.all(), "list", ticker, page] as const,
};
