import { Alert, Stack, Text, Title } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { CompanySummaryCard } from "./components/company-summary-card";
import { SummaryTickerForm } from "./components/summary-ticker-form";
import { useSummariesQueries } from "./queries/use-summaries-queries";

export function SummariesApp() {
  const [submitted, setSubmitted] = useState<string[]>([]);
  const { summariesQuery } = useSummariesQueries();
  const query = useQuery(summariesQuery(submitted));

  function handleViewSummaries(tickers: string[]) {
    if (submitted === tickers) {
      void query.refetch();
    } else {
      setSubmitted(tickers);
    }
  }

  return (
    <Stack component="main" p={{ base: "md", sm: "xl" }} gap="xl" ta="left">
      <Title order={1}>Company summaries</Title>
      <SummaryTickerForm
        onView={handleViewSummaries}
        loadingTickers={query.isFetching ? submitted : undefined}
      />
      {submitted.length > 0 && (
        <Stack component="section">
          <Title order={2}>Summaries for {submitted.join(", ")}</Title>
          {query.isFetching && <Text role="status">Loading summaries…</Text>}
          {query.isError && (
            <Alert color="red" role="alert">
              {query.error.message}
            </Alert>
          )}
          {query.isSuccess &&
            query.data.map((company) => (
              <CompanySummaryCard key={company.ticker} company={company} />
            ))}
        </Stack>
      )}
    </Stack>
  );
}
