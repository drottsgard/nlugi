import type { FilingDTO } from "./filings.dto";

export interface Filing {
  accessionNumber: string;
  filingDate: string;
  reportDate: string;
  form: string;
}

export function createFiling(dto: FilingDTO): Filing {
  return {
    accessionNumber: dto.accessionNumber,
    filingDate: dto.filingDate,
    reportDate: dto.reportDate,
    form: dto.form,
  };
}
