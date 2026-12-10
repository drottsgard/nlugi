export const filingsQueryKeys = {
  all: () => ["filings"] as const,
  list: (ticker: string) =>
    [...filingsQueryKeys.all(), "list", ticker] as const,
};
