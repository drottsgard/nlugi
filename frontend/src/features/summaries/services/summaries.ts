import { createCompanySummary, type CompanySummary } from "./summaries.domain";
import { isSummariesResponseDTO } from "./summaries.dto";

export async function getSummaries(
  tickers: string[],
): Promise<CompanySummary[]> {
  const params = new URLSearchParams();
  for (const ticker of tickers) params.append("ticker", ticker);

  const response = await fetch(`/filings/summary?${params}`);
  if (!response.ok)
    throw new Error(
      `Could not load summaries for ${tickers.join(", ")} (HTTP ${response.status}).`,
    );

  const data: unknown = await response.json();
  if (!isSummariesResponseDTO(data)) {
    throw new Error("Invalid company summary response.");
  }

  return data.map(createCompanySummary);
}
