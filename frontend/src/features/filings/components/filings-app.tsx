import { useQuery } from "@tanstack/react-query";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useFilingsQueries } from "../queries/use-filings-queries";
import type { FilingSort } from "../services/filings";
import styles from "./filings-app.module.css";

export function FilingsApp() {
  const [{ ticker, form }, setSearch] = useState({ ticker: "", form: "" });

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setSearch({
      ticker: String(fields.get("ticker") ?? "").trim().toUpperCase(),
      form: String(fields.get("form") ?? "").trim().toUpperCase(),
    });
  }

  return (
    <main className={styles.page}>
      <h1>Company filings</h1>
      <form className={styles.controls} onSubmit={handleSubmit}>
        <label htmlFor="ticker">Company ticker</label>
        <input
          id="ticker"
          name="ticker"
          placeholder="e.g. AAPL"
          required
          pattern=".*\S.*"
        />
        <label htmlFor="form">Form type (optional)</label>
        <input id="form" name="form" placeholder="e.g. 10-K" />
        <button type="submit">View filings</button>
      </form>
      {ticker && <FilingsList key={JSON.stringify([ticker, form])} ticker={ticker} form={form} />}
    </main>
  );
}

function FilingsList({ ticker, form }: { ticker: string; form: string }) {
  const { filingsQuery } = useFilingsQueries();
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<FilingSort>("-filingDate");
  const query = useQuery(filingsQuery({ ticker, page, sort, form }));

  function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
    setSort(event.currentTarget.value === "filingDate" ? "filingDate" : "-filingDate");
    setPage(1);
  }

  function handleFirstPage() {
    setPage(1);
  }

  function handlePreviousPage() {
    setPage(page - 1);
  }

  function handleNextPage() {
    setPage(page + 1);
  }

  if (query.isPending)
    return <p role="status">Loading filings for {ticker}…</p>;
  if (query.isError)
    return (
      <p role="alert">
        Could not load filings for {ticker}: {query.error.message}
        {page > 1 && (
          <button onClick={handleFirstPage}>Back to first page</button>
        )}
      </p>
    );
  if (!query.data.filings.length && page === 1)
    return <p>No filings found for {ticker}.</p>;

  return (
    <section>
      <h2>{ticker} filings</h2>
      <label className={styles.controls}>
        Sort filings by filing date
        <select value={sort} onChange={handleSortChange}>
          <option value="-filingDate">Newest first</option>
          <option value="filingDate">Oldest first</option>
        </select>
      </label>
      <ul className={styles.list}>
        {query.data.filings.map((filing) => (
          <li key={filing.accessionNumber}>
            <strong>Form {filing.form}</strong>
            <span>Filed {filing.filingDate}</span>
            <span>Report date: {filing.reportDate || "—"}</span>
            <span>
              Accession:{" "}
              <a href={filing.filingUrl} target="_blank" rel="noopener noreferrer">
                {filing.accessionNumber}
              </a>
            </span>
          </li>
        ))}
      </ul>
      <nav className={styles.controls} aria-label="Filings pagination">
        <button
          disabled={query.isPlaceholderData || !query.data.hasPrevious}
          onClick={handlePreviousPage}
        >
          Previous
        </button>
        <span role="status">
          {query.isPlaceholderData ? `Loading page ${page}…` : `Page ${page}`}
        </span>
        <button
          disabled={query.isPlaceholderData || !query.data.hasNext}
          onClick={handleNextPage}
        >
          Next
        </button>
      </nav>
    </section>
  );
}
