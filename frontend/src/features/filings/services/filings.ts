import { createFiling, type Filing } from "./filings.domain";
import { isFilingsResponseDTO } from "./filings.dto";

export type FilingSort = "filingDate" | "-filingDate";

export interface FilingsParams {
  ticker: string;
  page: number;
  sort: FilingSort;
  form?: string;
}

export async function getFilings({
  ticker,
  page,
  sort,
  form,
}: FilingsParams): Promise<{
  filings: Filing[];
  hasPrevious: boolean;
  hasNext: boolean;
}> {
  const params = new URLSearchParams({ "page[number]": String(page), sort });
  if (form) params.set("filter[form]", form);
  const response = await fetch(
    `/companies/${encodeURIComponent(ticker)}/filings?${params}`,
  );
  if (!response.ok) {
    throw new Error(
      `Failed to fetch filings for ${ticker}: HTTP ${response.status}`,
    );
  }

  const payload = await response.json();
  if (!isFilingsResponseDTO(payload)) {
    throw new Error(`Invalid filings response for ${ticker}`);
  }

  return {
    filings: payload.data.map(createFiling),
    hasPrevious: payload.links.prev !== null,
    hasNext: payload.links.next !== null,
  };
}
