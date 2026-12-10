import type { SecRecentFilings } from "../../../clients/sec-client";

export interface Filing {
  accessionNumber: string;
  filingDate: string;
  reportDate: string;
  form: string;
};

export function mapFilings(recent: SecRecentFilings): Filing[] {
  return recent.accessionNumber.map((accessionNumber, index) => ({
    accessionNumber,
    filingDate: recent.filingDate[index],
    reportDate: recent.reportDate[index],
    form: recent.form[index],
  }));
}
