import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useState, type SubmitEvent } from "react";

interface SummaryTickerFormProps {
  onView: (tickers: string[]) => void;
  loadingTickers?: string[];
}

export function SummaryTickerForm({
  onView,
  loadingTickers,
}: SummaryTickerFormProps) {
  const [input, setInput] = useState("");
  const [tickers, setTickers] = useState<string[]>([]);
  const ticker = input.trim().toUpperCase();
  const canAdd = ticker.length > 0 && !tickers.includes(ticker);

  function handleAdd(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canAdd) return;
    setTickers([...tickers, ticker]);
    setInput("");
  }

  return (
    <Stack align="flex-start">
      <form onSubmit={handleAdd}>
        <Group align="end">
          <TextInput
            label="Company ticker"
            value={input}
            placeholder="e.g. SPOT"
            onChange={(event) => setInput(event.currentTarget.value)}
          />
          <Button type="submit" variant="light" disabled={!canAdd}>
            Add ticker
          </Button>
        </Group>
      </form>
      {tickers.length > 0 && (
        <Group role="group" aria-label="Selected tickers" gap="xs">
          {tickers.map((symbol) => (
            <Button
              key={symbol}
              size="compact-sm"
              variant="light"
              radius="xl"
              aria-label={`Remove ${symbol}`}
              onClick={() =>
                setTickers(tickers.filter((item) => item !== symbol))
              }
            >
              {symbol} ×
            </Button>
          ))}
        </Group>
      )}
      <Button
        disabled={!tickers.length || loadingTickers === tickers}
        onClick={() => onView(tickers)}
      >
        View summaries
      </Button>
    </Stack>
  );
}
