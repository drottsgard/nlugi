export interface CompanySummaryDTO {
  ticker: string;
  last10KReportDate: string | null;
  forms: { form: string; amount: number }[];
}

function isCompanySummaryDTO(value: unknown): value is CompanySummaryDTO {
  return (
    typeof value === "object" &&
    value !== null &&
    "ticker" in value &&
    typeof value.ticker === "string" &&
    "last10KReportDate" in value &&
    (value.last10KReportDate === null ||
      typeof value.last10KReportDate === "string") &&
    "forms" in value &&
    Array.isArray(value.forms) &&
    value.forms.every(
      (item) =>
        item && typeof item.form === "string" && Number.isInteger(item.amount),
    )
  );
}

export function isSummariesResponseDTO(
  value: unknown,
): value is CompanySummaryDTO[] {
  return Array.isArray(value) && value.every(isCompanySummaryDTO);
}
