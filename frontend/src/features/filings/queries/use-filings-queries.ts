import { queryOptions } from "@tanstack/react-query";
import { getFilings } from "../services/filings";
import { filingsQueryKeys } from "./filings-query-keys";

export function useFilingsQueries() {
  const filingsQuery = (ticker: string) => {
    return queryOptions({
      queryKey: filingsQueryKeys.list(ticker),
      queryFn: () => getFilings(ticker),
    });
  };

  return { filingsQuery };
}
