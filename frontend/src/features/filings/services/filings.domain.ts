import type { FilingDTO } from "./filings.dto";

export interface Filing {
  accessionNumber: string;
  filingUrl: string;
  filingDate: string;
  reportDate: string;
  form: string;
}

export function createFiling(dto: FilingDTO): Filing {
  return {
    accessionNumber: dto.accessionNumber,
    filingUrl: dto.filingUrl,
    filingDate: dto.filingDate,
    reportDate: dto.reportDate,
    form: dto.form,
  };
}
