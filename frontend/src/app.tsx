import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FilingsApp } from "./features/filings/components/filings-app";

const FIVE_MINUTES_MS = 30000;

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: FIVE_MINUTES_MS } },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FilingsApp />
    </QueryClientProvider>
  );
}

export default App;
