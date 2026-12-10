import '@mantine/core/styles.css';

import { MantineProvider } from '@mantine/core';

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { FilingsApp } from "./features/filings/components/filings-app";
import { SummariesApp } from "./features/summaries/components/summaries-app";

const FIVE_MINUTES_MS = 30000;

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: FIVE_MINUTES_MS } },
});

function App() {
  const [view, setView] = useState<"filings" | "summaries">("filings");

  function handleShowFilings() {
    setView("filings");
  }

  function handleShowSummaries() {
    setView("summaries");
  }

  return (
    <MantineProvider>
    <QueryClientProvider client={queryClient}>
      <nav aria-label="Company tools">
        <button type="button" aria-pressed={view === "filings"} onClick={handleShowFilings}>
          Filings
        </button>
        <button type="button" aria-pressed={view === "summaries"} onClick={handleShowSummaries}>
          Summaries
        </button>
      </nav>
      {view === "summaries" ? <SummariesApp /> : <FilingsApp />}
    </QueryClientProvider>
    </MantineProvider>
  );
}

export default App;
