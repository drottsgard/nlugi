import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { getFilings, type FilingsParams } from "../services/filings";
import { filingsQueryKeys } from "./filings-query-keys";

export function useFilingsQueries() {
  const filingsQuery = (params: FilingsParams) => {
    return queryOptions({
      queryKey: filingsQueryKeys.list(params),
      queryFn: () => getFilings(params),
      placeholderData: keepPreviousData,
    });
  };

  return { filingsQuery };
}
