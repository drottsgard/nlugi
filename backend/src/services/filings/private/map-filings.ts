import type { SecRecentFilings } from "../../../clients/sec-client";

export interface Filing {
  accessionNumber: string;
  filingUrl: string;
  filingDate: string;
  reportDate: string;
  form: string;
};

export function mapFilings(recent: SecRecentFilings, cik: number): Filing[] {
  return recent.accessionNumber.map((accessionNumber, index) => ({
    accessionNumber,
    filingUrl: `https://www.sec.gov/Archives/edgar/data/${cik}/${accessionNumber.replace(/-/g, "")}/${recent.primaryDocument[index]}`,
    filingDate: recent.filingDate[index],
    reportDate: recent.reportDate[index],
    form: recent.form[index],
  }));
}
