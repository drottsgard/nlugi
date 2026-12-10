import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";

import { Button, createTheme, Group, MantineProvider } from "@mantine/core";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { FilingsApp } from "./features/filings/filings-app";
import { SummariesApp } from "./features/summaries/summaries-app";

const FIVE_MINUTES_MS = 30000;
const theme = createTheme({ primaryColor: "teal" });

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
    <MantineProvider theme={theme} forceColorScheme="light">
      <QueryClientProvider client={queryClient}>
        <Group
          component="nav"
          aria-label="Company tools"
          gap="xs"
          p={{ base: "md", sm: "xl" }}
        >
          <Button
            type="button"
            variant={view === "filings" ? "filled" : "light"}
            aria-pressed={view === "filings"}
            onClick={handleShowFilings}
          >
            Filings
          </Button>
          <Button
            type="button"
            variant={view === "summaries" ? "filled" : "light"}
            aria-pressed={view === "summaries"}
            onClick={handleShowSummaries}
          >
            Summaries
          </Button>
        </Group>
        {view === "summaries" ? <SummariesApp /> : <FilingsApp />}
      </QueryClientProvider>
    </MantineProvider>
  );
}

export default App;
