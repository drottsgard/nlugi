import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { getFilings, type FilingSort } from "../services/filings";
import { filingsQueryKeys } from "./filings-query-keys";

export function useFilingsQueries() {
  const filingsQuery = (ticker: string, page: number, sort: FilingSort) => {
    return queryOptions({
      queryKey: filingsQueryKeys.list(ticker, page, sort),
      queryFn: () => getFilings(ticker, page, sort),
      placeholderData: keepPreviousData,
    });
  };

  return { filingsQuery };
}
