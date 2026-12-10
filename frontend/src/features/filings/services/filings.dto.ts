export interface FilingDTO {
  accessionNumber: string;
  filingUrl: string;
  filingDate: string;
  reportDate: string;
  form: string;
}

export interface FilingsResponseDTO {
  data: FilingDTO[];
  links: { prev: string | null; next: string | null };
}

function isFilingDTO(value: unknown): value is FilingDTO {
  return (
    typeof value === "object" &&
    value !== null &&
    "accessionNumber" in value &&
    typeof value.accessionNumber === "string" &&
    "filingUrl" in value &&
    typeof value.filingUrl === "string" &&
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
    value.data.every(isFilingDTO) &&
    "links" in value &&
    typeof value.links === "object" &&
    value.links !== null &&
    "prev" in value.links &&
    (value.links.prev === null || typeof value.links.prev === "string") &&
    "next" in value.links &&
    (value.links.next === null || typeof value.links.next === "string")
  );
}
