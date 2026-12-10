import type { CompanySummaryDTO } from "./summaries.dto";

export interface CompanySummary {
  ticker: string;
  last10KReportDate: string | null;
  forms: { form: string; amount: number }[];
}

export function createCompanySummary(dto: CompanySummaryDTO): CompanySummary {
  return {
    ticker: dto.ticker,
    last10KReportDate: dto.last10KReportDate,
    forms: dto.forms.map(({ form, amount }) => ({ form, amount })),
  };
}
