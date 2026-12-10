import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { getFilings } from "../services/filings";
import { filingsQueryKeys } from "./filings-query-keys";

export function useFilingsQueries() {
  const filingsQuery = (ticker: string, page: number) => {
    return queryOptions({
      queryKey: filingsQueryKeys.list(ticker, page),
      queryFn: () => getFilings(ticker, page),
      placeholderData: keepPreviousData,
    });
  };

  return { filingsQuery };
}
