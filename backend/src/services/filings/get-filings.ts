import { secClient } from "../../clients/sec-client";
import { mapFilings, type Filing } from "./private/map-filings";

interface ServiceError {
  error: {
    message: string;
    type: string;
  };
}

interface ServiceResult<T> {
  result: T;
}

export async function getFilings(
  ticker: string,
  sort?: "filingDate" | "-filingDate",
  form?: string,
): Promise<ServiceError | ServiceResult<Filing[]>> {
  const sec = secClient();
  const companies = await sec.getCompanyTickers();
  const company = Object.values(companies).find((entry) => entry.ticker === ticker);
  if (!company) {
    return {
      error: {
        message: `No company found for ticker ${ticker}`,
        type: "NOT_FOUND",
      },
    };
  }

  const companySubmissions = await sec.getCompanySubmissions(company.cik_str);
  let filings = mapFilings(companySubmissions.filings.recent, company.cik_str);
  if (form !== undefined) {
    const formType = form.toUpperCase();
    filings = filings.filter((filing) => filing.form.toUpperCase() === formType);
  }
  if (sort) {
    const direction = sort === "-filingDate" ? -1 : 1;
    filings.sort((a, b) => direction * a.filingDate.localeCompare(b.filingDate));
  }
  return { result: filings };
}
