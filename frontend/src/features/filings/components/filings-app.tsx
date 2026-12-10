import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useFilingsQueries } from "../queries/use-filings-queries";
import styles from "./filings-app.module.css";

export function FilingsApp() {
  const [ticker, setTicker] = useState("");

  return (
    <main className={styles.page}>
      <h1>Company filings</h1>
      <form
        className={styles.controls}
        onSubmit={(event) => {
          event.preventDefault();
          const symbol = new FormData(event.currentTarget).get("ticker");
          if (typeof symbol === "string")
            setTicker(symbol.trim().toUpperCase());
        }}
      >
        <label htmlFor="ticker">Company ticker</label>
        <input
          id="ticker"
          name="ticker"
          placeholder="e.g. AAPL"
          required
          pattern=".*\S.*"
        />
        <button type="submit">View filings</button>
      </form>
      {ticker && <FilingsList key={ticker} ticker={ticker} />}
    </main>
  );
}

function FilingsList({ ticker }: { ticker: string }) {
  const { filingsQuery } = useFilingsQueries();
  const [page, setPage] = useState(1);
  const query = useQuery(filingsQuery(ticker, page));
  const [order, setOrder] = useState("newest");

  if (query.isPending)
    return <p role="status">Loading filings for {ticker}…</p>;
  if (query.isError)
    return (
      <p role="alert">
        Could not load filings for {ticker}: {query.error.message}
        {page > 1 && (
          <button onClick={() => setPage(1)}>Back to first page</button>
        )}
      </p>
    );
  if (!query.data.filings.length && page === 1)
    return <p>No filings found for {ticker}.</p>;

  const filings = [...query.data.filings].sort((a, b) =>
    order === "newest"
      ? b.filingDate.localeCompare(a.filingDate)
      : a.filingDate.localeCompare(b.filingDate),
  );

  return (
    <section>
      <h2>{ticker} filings</h2>
      <label className={styles.controls}>
        Sort this page by filing date
        <select
          value={order}
          onChange={(event) => setOrder(event.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </label>
      <ul className={styles.list}>
        {filings.map((filing) => (
          <li key={filing.accessionNumber}>
            <strong>Form {filing.form}</strong>
            <span>Filed {filing.filingDate}</span>
            <span>Report date: {filing.reportDate || "—"}</span>
            <span>Accession: {filing.accessionNumber}</span>
          </li>
        ))}
      </ul>
      <nav className={styles.controls} aria-label="Filings pagination">
        <button
          disabled={query.isPlaceholderData || !query.data.hasPrevious}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
        <span role="status">
          {query.isPlaceholderData ? `Loading page ${page}…` : `Page ${page}`}
        </span>
        <button
          disabled={query.isPlaceholderData || !query.data.hasNext}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </nav>
    </section>
  );
}
