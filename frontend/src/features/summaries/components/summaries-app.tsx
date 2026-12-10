import { useQuery } from "@tanstack/react-query";
import { useState, type ChangeEvent, type MouseEvent, type SubmitEvent } from "react";
import { useSummariesQueries } from "../queries/use-summaries-queries";
import styles from "./summaries-app.module.css";

export function SummariesApp() {
  const [input, setInput] = useState("");
  const [tickers, setTickers] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<string[]>([]);
  const { summariesQuery } = useSummariesQueries();
  const query = useQuery(summariesQuery(submitted));
  const ticker = input.trim().toUpperCase();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ticker || tickers.includes(ticker)) return;
    setTickers([...tickers, ticker]);
    setInput("");
  }

  function handleTickerChange(event: ChangeEvent<HTMLInputElement>) {
    setInput(event.currentTarget.value);
  }

  function handleRemoveTicker(event: MouseEvent<HTMLButtonElement>) {
    const symbol = event.currentTarget.value;
    setTickers(tickers.filter((item) => item !== symbol));
  }

  function handleViewSummaries() {
    if (submitted === tickers) {
      void query.refetch();
    } else {
      setSubmitted(tickers);
    }
  }

  return (
    <main className={styles.page}>
      <h1>Company summaries</h1>
      <form className={styles.controls} onSubmit={handleSubmit}>
        <label htmlFor="summary-ticker">Company ticker</label>
        <input id="summary-ticker" value={input} placeholder="e.g. SPOT"
          onChange={handleTickerChange} />
        <button disabled={!ticker || tickers.includes(ticker)}>Add ticker</button>
      </form>

      <ul className={styles.pills} aria-label="Selected tickers">
        {tickers.map((symbol) => (
          <li key={symbol}>
            <button type="button" value={symbol} aria-label={`Remove ${symbol}`}
              onClick={handleRemoveTicker}>
              {symbol} <span aria-hidden="true">×</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" disabled={!tickers.length || (submitted === tickers && query.isFetching)}
        onClick={handleViewSummaries}>View summaries</button>

      {submitted.length > 0 && (
        <section>
          <h2>Summaries for {submitted.join(", ")}</h2>
          {query.isFetching && <p role="status">Loading summaries…</p>}
          {query.isError && <p role="alert">{query.error.message}</p>}
          {query.isSuccess && query.data.map((company) => (
            <article key={company.ticker}>
              <h3>{company.ticker}</h3>
              <p>Latest 10-K report date: {company.last10KReportDate?.slice(0, 10) ?? "Unavailable"}</p>
              {company.forms.length ? (
                <ul aria-label="Form counts in the last 12 months">
                  {company.forms.map(({ form, amount }) => <li key={form}>{form}: {amount}</li>)}
                </ul>
              ) : <p>No filings in the last 12 months.</p>}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
