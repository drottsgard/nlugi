# Wire form query parameter

[Reviewer index](../PROMPT-LOG.md) · Session `ses_d9e8df119ffebaCAcs0eTwaIjh`

Opened 2026-12-10T19:33:14.599Z · Last updated 2026-12-10T19:33:39.839Z

Delegated task from [parent session](14-sec-form-type-filters.md). User-role entries here are agent task instructions.

## Prompt 1 · 2026-12-10T19:33:14.610Z


```
You are a subagent spawned by another session.
Implement frontend query key, query factory and frontend service changes only for optional trailing form string; send form query param when nonempty. Parent handles UI and backend.
```


**`skill` · 2026-12-10T19:33:17.458Z · completed, 2 ms**


```
{
  "id": "tanstack-query"
}
```


<details><summary>Recorded result</summary>

```
[Result body omitted.]
```

</details>

**`shell` · 2026-12-10T19:33:19.653Z · completed, exit 0, 45 ms**


```
rg -l 'queryOptions|new QueryClient' | head -80; ls
```


<details><summary>Recorded result</summary>

```
frontend/src/app.tsx
frontend/src/features/filings/queries/use-filings-queries.ts
backend
bun.lock
foo.json
frontend
node_modules
NOTES.md
package.json
README.md

```

</details>

**`shell` · 2026-12-10T19:33:22.735Z · completed, exit 0, 78 ms**


```
cat frontend/src/features/filings/queries/*; ls -R frontend/src/features/filings; cat frontend/src/app.tsx | head -65; cat frontend/package.json; rg -n 'getFilings|fetchFilings' frontend/src
```


<details><summary>Recorded result</summary>

```
import type { FilingSort } from "../services/filings";

export const filingsQueryKeys = {
  all: () => ["filings"] as const,
  list: (ticker: string, page: number, sort: FilingSort) =>
    [...filingsQueryKeys.all(), "list", ticker, page, sort] as const,
};
import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { getFilings, type FilingSort } from "../services/filings";
import { filingsQueryKeys } from "./filings-query-keys";

export function useFilingsQueries() {
  const filingsQuery = (ticker: string, page: number, sort: FilingSort) => {
    return queryOptions({
      queryKey: filingsQueryKeys.list(ticker, page, sort),
      queryFn: () => getFilings(ticker, page, sort),
      placeholderData: keepPreviousData,
    });
  };

  return { filingsQuery };
}
components
queries
services

frontend/src/features/filings/components:
filings-app.module.css
filings-app.tsx

frontend/src/features/filings/queries:
filings-query-keys.ts
use-filings-queries.ts

frontend/src/features/filings/services:
filings.domain.ts
filings.dto.ts
filings.ts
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
{
  "name": "frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "@tanstack/react-query": "^5.108.7",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@types/node": "^26.6.6",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.3.0",
    "oxlint": "^1.94.0",
    "typescript": "~7.0.2",
    "vite": "^8.4.0"
  }
}
frontend/src/features/filings/services/filings.ts:6:export async function getFilings(
frontend/src/features/filings/queries/use-filings-queries.ts:2:import { getFilings, type FilingSort } from "../services/filings";
frontend/src/features/filings/queries/use-filings-queries.ts:9:      queryFn: () => getFilings(ticker, page, sort),

```

</details>

**`read` · 2026-12-10T19:33:25.849Z · completed, 14 ms**


```
{
  "path": "frontend/src/features/filings/services/filings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/src/features/filings/services/filings.ts, lines 1-31
1: import { createFiling, type Filing } from "./filings.domain";
2: import { isFilingsResponseDTO } from "./filings.dto";
3: 
4: export type FilingSort = "filingDate" | "-filingDate";
5: 
6: export async function getFilings(
7:   ticker: string,
8:   page: number,
9:   sort: FilingSort,
10: ): Promise<{ filings: Filing[]; hasPrevious: boolean; hasNext: boolean }> {
11:   const params = new URLSearchParams({ "page[number]": String(page), sort });
12:   const response = await fetch(
13:     `/companies/${encodeURIComponent(ticker)}/filings?${params}`,
14:   );
15:   if (!response.ok) {
16:     throw new Error(
17:       `Failed to fetch filings for ${ticker}: HTTP ${response.status}`,
18:     );
19:   }
20: 
21:   const payload = await response.json();
22:   if (!isFilingsResponseDTO(payload)) {
23:     throw new Error(`Invalid filings response for ${ticker}`);
24:   }
25: 
26:   return {
27:     filings: payload.data.map(createFiling),
28:     hasPrevious: payload.links.prev !== null,
29:     hasNext: payload.links.next !== null,
30:   };
31: }
```

</details>

**`patch` · 2026-12-10T19:33:33.718Z · completed, 19 ms**


```
*** Begin Patch
*** Update File: frontend/src/features/filings/queries/filings-query-keys.ts
@@
-  list: (ticker: string, page: number, sort: FilingSort) =>
-    [...filingsQueryKeys.all(), "list", ticker, page, sort] as const,
+  list: (ticker: string, page: number, sort: FilingSort, form = "") =>
+    [...filingsQueryKeys.all(), "list", ticker, page, sort, form] as const,
*** Update File: frontend/src/features/filings/queries/use-filings-queries.ts
@@
-  const filingsQuery = (ticker: string, page: number, sort: FilingSort) => {
+  const filingsQuery = (ticker: string, page: number, sort: FilingSort, form = "") => {
@@
-      queryKey: filingsQueryKeys.list(ticker, page, sort),
-      queryFn: () => getFilings(ticker, page, sort),
+      queryKey: filingsQueryKeys.list(ticker, page, sort, form),
+      queryFn: () => getFilings(ticker, page, sort, form),
*** Update File: frontend/src/features/filings/services/filings.ts
@@
   sort: FilingSort,
+  form = "",
@@
   const params = new URLSearchParams({ "page[number]": String(page), sort });
+  if (form) params.set("form", form);
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M frontend/src/features/filings/queries/filings-query-keys.ts
M frontend/src/features/filings/queries/use-filings-queries.ts
M frontend/src/features/filings/services/filings.ts
```

</details>

**`shell` · 2026-12-10T19:33:36.334Z · completed, exit 0, 419 ms**


```
{
  "command": "bun run lint && bun run build",
  "workdir": "./frontend"
}
```


<details><summary>Recorded result</summary>

```
$ oxlint
$ tsc -b && vite build
vite v8.4.2 building client environment for production...
transforming...
✓ 68 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/index-CDH8gnqb.css    2.29 kB │ gzip:  1.05 kB
dist/assets/index-CbUiYxaE.js   257.16 kB │ gzip: 79.72 kB

✓ built in 73ms

```

</details>

**Assistant · 2026-12-10T19:33:36.779Z**

Added an optional trailing `form` string to the filings query key, factory, and service. Nonempty forms get distinct cache keys and are sent as the `form` query parameter. Empty and omitted forms share a cache key and omit the parameter.

Frontend lint, typecheck, and production build passed. No UI or backend files changed.
