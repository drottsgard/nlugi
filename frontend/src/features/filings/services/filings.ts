import { createFiling, type Filing } from "./filings.domain";
import { isFilingsResponseDTO } from "./filings.dto";

export async function getFilings(ticker: string): Promise<Filing[]> {
  const response = await fetch(
    `/companies/${encodeURIComponent(ticker)}/filings`,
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

  return payload.data.map((dto) => createFiling(dto));
}
