import { Stack, Title } from "@mantine/core";
import { useState } from "react";
import { FilingsResults } from "./components/filings-results";
import {
  FilingsSearchForm,
  type FilingsSearch,
} from "./components/filings-search-form";

export function FilingsApp() {
  const [search, setSearch] = useState<FilingsSearch | null>(null);

  return (
    <Stack component="main" p={{ base: "md", sm: "xl" }} gap="xl" ta="left">
      <Title order={1}>Company filings</Title>
      <FilingsSearchForm onSearch={setSearch} />
      {search && (
        <FilingsResults
          key={JSON.stringify([search.ticker, search.form])}
          {...search}
        />
      )}
    </Stack>
  );
}
