import { Button, Group, TextInput } from "@mantine/core";
import type { SubmitEvent } from "react";

export interface FilingsSearch {
  ticker: string;
  form: string;
}

export function FilingsSearchForm({
  onSearch,
}: {
  onSearch: (search: FilingsSearch) => void;
}) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    onSearch({
      ticker: String(fields.get("ticker") ?? "")
        .trim()
        .toUpperCase(),
      form: String(fields.get("form") ?? "")
        .trim()
        .toUpperCase(),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <Group align="end">
        <TextInput
          label="Company ticker"
          name="ticker"
          placeholder="e.g. AAPL"
          required
          pattern=".*\S.*"
        />
        <TextInput
          label="Form type (optional)"
          name="form"
          placeholder="e.g. 10-K"
        />
        <Button type="submit">View filings</Button>
      </Group>
    </form>
  );
}
