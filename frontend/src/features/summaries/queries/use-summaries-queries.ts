import { queryOptions } from "@tanstack/react-query";
import { getSummaries } from "../services/summaries";
import { summariesQueryKeys } from "./summaries-query-keys";

export function useSummariesQueries() {
  const summariesQuery = (tickers: string[]) => {
    return queryOptions({
      queryKey: summariesQueryKeys.list(tickers),
      queryFn: () => getSummaries(tickers),
      enabled: tickers.length > 0,
    });
  };

  return { summariesQuery };
}
