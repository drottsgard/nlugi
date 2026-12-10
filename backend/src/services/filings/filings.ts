import { secClient } from "../../clients/sec-client";
import { mapFilings, type Filing } from "./private/map-filings";

interface ServiceError {
  error: {
    message: string;
    type: string;
  };
}

export type ServiceResponse<T> = ServiceError | { result: T };

const sec = secClient();

export async function getCompanyFilings(
  ticker: string,
): Promise<ServiceResponse<Filing[]>> {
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

  const submissions = await sec.getCompanySubmissions(company.cik_str);
  return { result: mapFilings(submissions.filings.recent, company.cik_str) };
}

export async function getFilings(
  ticker: string,
  sort?: "filingDate" | "-filingDate",
  form?: string,
): Promise<ServiceResponse<Filing[]>> {
  const response = await getCompanyFilings(ticker);
  if ("error" in response) return response;

  let filings = response.result;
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

interface CompanySummary {
  ticker: string;
  last10KReportDate: string | null;
  forms: { form: string; amount: number }[];
}

export async function getSummary(tickers: string[]): Promise<ServiceResponse<CompanySummary[]>> {
  const today = new Date();
  const cutoff = new Date(today);
  cutoff.setUTCFullYear(today.getUTCFullYear() - 1);
  if (cutoff.getUTCMonth() !== today.getUTCMonth()) cutoff.setUTCDate(0);
  const start = cutoff.toISOString().slice(0, 10);
  const end = today.toISOString().slice(0, 10);

  const result: CompanySummary[] = [];
  for (const ticker of tickers) {
    const response = await getCompanyFilings(ticker);
    if ("error" in response) return response;

    const filingsFromLastYear = response.result.filter(
      ({ filingDate }) => filingDate >= start && filingDate <= end,
    );

    let last10KReportDate: string | null = null;
    for (const { reportDate, form } of filingsFromLastYear) {
      const isDatedAnnualReport = form === "10-K" && Boolean(reportDate);
      if (!isDatedAnnualReport) continue;

      const isLatestReportDate = last10KReportDate === null || reportDate > last10KReportDate;
      if (isLatestReportDate) {
        last10KReportDate = reportDate;
      }
    }

    const counts = new Map<string, number>();
    for (const { form } of filingsFromLastYear) {
      counts.set(form, (counts.get(form) ?? 0) + 1);
    }

    result.push({
      ticker,
      last10KReportDate: last10KReportDate === null ? null : new Date(last10KReportDate).toISOString(),
      forms: Array.from(counts, ([form, amount]) => ({ form, amount })),
    });
  }
  return { result };
}
