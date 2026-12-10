import {
  Alert,
  Button,
  Group,
  NativeSelect,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useState, type ChangeEvent } from "react";
import { useFilingsQueries } from "../queries/use-filings-queries";
import type { FilingSort } from "../services/filings";
import type { FilingsSearch } from "./filings-search-form";
import { FilingsTable } from "./filings-table";

export function FilingsResults({ ticker, form }: FilingsSearch) {
  const { filingsQuery } = useFilingsQueries();
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<FilingSort>("-filingDate");
  const query = useQuery(filingsQuery({ ticker, page, sort, form }));

  function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
    setSort(
      event.currentTarget.value === "filingDate" ? "filingDate" : "-filingDate",
    );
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
    return <Text role="status">Loading filings for {ticker}…</Text>;
  if (query.isError)
    return (
      <Alert color="red" role="alert">
        Could not load filings for {ticker}: {query.error.message}
        {page > 1 && (
          <Group mt="sm">
            <Button variant="light" onClick={handleFirstPage}>
              Back to first page
            </Button>
          </Group>
        )}
      </Alert>
    );
  if (!query.data.filings.length && page === 1)
    return <Text>No filings found for {ticker}.</Text>;

  return (
    <Stack component="section">
      <Group justify="space-between" align="end">
        <Title order={2}>{ticker} filings</Title>
        <NativeSelect
          label="Sort filings by filing date"
          value={sort}
          onChange={handleSortChange}
        >
          <option value="-filingDate">Newest first</option>
          <option value="filingDate">Oldest first</option>
        </NativeSelect>
      </Group>
      <FilingsTable ticker={ticker} filings={query.data.filings} />
      <Group component="nav" aria-label="Filings pagination">
        <Button
          variant="default"
          disabled={query.isPlaceholderData || !query.data.hasPrevious}
          onClick={handlePreviousPage}
        >
          Previous
        </Button>
        <Text role="status">{`Page ${page}`}</Text>
        <Button
          variant="default"
          disabled={query.isPlaceholderData || !query.data.hasNext}
          onClick={handleNextPage}
        >
          Next
        </Button>
      </Group>
    </Stack>
  );
}
