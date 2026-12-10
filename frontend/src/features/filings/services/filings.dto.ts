export interface FilingDTO {
  accessionNumber: string;
  filingDate: string;
  reportDate: string;
  form: string;
}

export interface FilingsResponseDTO {
  data: FilingDTO[];
}

function isFilingDTO(value: unknown): value is FilingDTO {
  return (
    typeof value === "object" &&
    value !== null &&
    "accessionNumber" in value &&
    typeof value.accessionNumber === "string" &&
    "filingDate" in value &&
    typeof value.filingDate === "string" &&
    "reportDate" in value &&
    typeof value.reportDate === "string" &&
    "form" in value &&
    typeof value.form === "string"
  );
}

export function isFilingsResponseDTO(
  value: unknown,
): value is FilingsResponseDTO {
  return (
    typeof value === "object" &&
    value !== null &&
    "data" in value &&
    Array.isArray(value.data) &&
    value.data.every(isFilingDTO)
  );
}
