type CompanyTicker = {
  cik_str: number;
  ticker: string;
  title: string;
};

export interface SecRecentFilings {
  accessionNumber: string[];
  primaryDocument: string[];
  filingDate: string[];
  reportDate: string[];
  form: string[];
}

export interface SecSubmissionFile {
  name: string;
  filingCount: number;
  filingFrom: string;
  filingTo: string;
}

interface Filings {
  recent: SecRecentFilings;
}

interface CompanySubmission {
  cik: string;
  name: string;
  filings: Filings;
}

export function secClient() {
  let companyTickers: Promise<Record<string, CompanyTicker>> | undefined;

  async function getCompanyTickers(): Promise<Record<string, CompanyTicker>> {
    if (companyTickers) return companyTickers;

    companyTickers = fetchCompanyTickers();
    try {
      return await companyTickers;
    } catch (error) {
      companyTickers = undefined;
      throw error;
    }
  }

  async function fetchCompanyTickers(): Promise<Record<string, CompanyTicker>> {
    const url = new URL("/files/company_tickers.json", "https://www.sec.gov");

    const response = await fetch(url, {
      headers: {
        "User-Agent": "MyApp contact@example.com",
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(`SEC company tickers request failed: ${response.status}`);
    }

    return response.json();
  }

  async function getCompanySubmissions(
    cik: number,
  ): Promise<CompanySubmission> {
    const paddedCik = String(cik).padStart(10, "0");

    const url = new URL(
      `/submissions/CIK${paddedCik}.json`,
      "https://data.sec.gov",
    );

    const response = await fetch(url, {
      headers: {
        "User-Agent": "MyApp contact@example.com",
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(
        `SEC submissions request for CIK ${cik} failed: ${response.status}`,
      );
    }

    return response.json();
  }

  return { getCompanyTickers, getCompanySubmissions };
}
