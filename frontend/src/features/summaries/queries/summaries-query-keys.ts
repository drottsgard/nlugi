export const summariesQueryKeys = {
  all: () => ["companies", "summary"] as const,
  list: (tickers: string[]) => [...summariesQueryKeys.all(), tickers] as const,
};
