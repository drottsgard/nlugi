# Filings response envelope and 404 handling

[Reviewer index](../PROMPT-LOG.md) · Session `ses_da3679049ffejTRr5L4d6oSKyj`

Opened 2026-12-09T20:57:03.684Z · Last updated 2026-12-09T20:57:31.047Z

## Prompt 1 · 2026-12-09T20:57:03.726Z


```
Update the @backend/src/routes/filings.ts to wrap the data in a  envelope.

we should also handle service error, e.g. NOT_FOUND should return 404
```


**`skill` · 2026-12-09T20:57:07.302Z · completed, 15 ms**


```
{
  "id": "coding-standards"
}
```


<details><summary>Recorded result</summary>

```
[Result body omitted.]
```

</details>

**`glob` · 2026-12-09T20:57:07.312Z · completed, 28 ms**


```
{
  "pattern": "backend/src/**/*.ts"
}
```


<details><summary>Recorded result</summary>

```
./backend/src/services/filings/private/mapFilings.ts
./backend/src/services/filings/getFilings.ts
./backend/src/routes/filings.ts
./backend/src/index.ts
./backend/src/clients/sec-client.ts
```

</details>

**`glob` · 2026-12-09T20:57:07.319Z · completed, 23 ms**


```
{
  "pattern": "**/AGENTS.md"
}
```


<details><summary>Recorded result</summary>

```
No files found
```

</details>

**`read` · 2026-12-09T20:57:11.605Z · completed, 21 ms**


```
{
  "path": "backend/src/services/filings/getFilings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/services/filings/getFilings.ts, lines 1-30
1: import { secClient } from "../../clients/sec-client";
2: import { mapFilings, type Filing } from "./private/mapFilings";
3: 
4: interface ServiceError {
5:   error: {
6:     message: string;
7:     type: string;
8:   };
9: }
10: 
11: interface ServiceResult<T> {
12:   result: T;
13: }
14: 
15: export async function getFilings(ticker: string): Promise<ServiceError | ServiceResult<Filing[]>> {
16:   const sec = secClient();
17:   const companies = await sec.getCompanyTickers();
18:   const company = Object.values(companies).find((entry) => entry.ticker === ticker);
19:   if (!company) {
20:     return {
21:       error: {
22:         message: `No company found for ticker ${ticker}`,
23:         type: "NOT_FOUND",
24:       },
25:     };
26:   }
27: 
28:   const companySubmissions = await sec.getCompanySubmissions(company.cik_str);
29:   return { result: mapFilings(companySubmissions.filings.recent) };
30: }
```

</details>

**`read` · 2026-12-09T20:57:11.614Z · completed, 14 ms**


```
{
  "path": "backend/src/routes/filings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/routes/filings.ts, lines 1-14
1: import { Elysia, t } from "elysia";
2: import { getFilings } from "../services/filings/getFilings";
3: 
4: export const filings = new Elysia().get(
5:   "/companies/:ticker/filings",
6:   // add handle service error.
7:   // add envelope
8:   ({ params }) => getFilings(params.ticker),
9:   {
10:     params: t.Object({
11:       ticker: t.String({ minLength: 1 })
12:     })
13:   }
14: );
```

</details>

**`grep` · 2026-12-09T20:57:11.620Z · completed, 17 ms**


```
{
  "pattern": "envelope|NOT_FOUND|getFilings\\(",
  "limit": 60
}
```


<details><summary>Recorded result</summary>

```
Found 6 matches
./backend/src/services/filings/getFilings.ts:
  Line 15: export async function getFilings(ticker: string): Promise<ServiceError | ServiceResult<Filing[]>> {

  Line 23:         type: "NOT_FOUND",


./backend/src/routes/filings.ts:
  Line 7:   // add envelope

  Line 8:   ({ params }) => getFilings(params.ticker),


./frontend/src/features/filings/services/filings.ts:
  Line 4: export async function getFilings(ticker: string): Promise<Filing[]> {


./frontend/src/features/filings/queries/use-filings-queries.ts:
  Line 9:       queryFn: () => getFilings(ticker),

```

</details>

**`read` · 2026-12-09T20:57:11.631Z · completed, 4 ms**


```
{
  "path": "backend/package.json"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/package.json, lines 1-16
1: {
2:   "name": "backend",
3:   "version": "1.0.50",
4:   "scripts": {
5:     "test": "echo \"Error: no test specified\" && exit 1",
6:     "dev": "bun run --watch src/index.ts"
7:   },
8:   "dependencies": {
9:     "elysia": "latest"
10:   },
11:   "devDependencies": {
12:     "bun-types": "1.4.5",
13:     "typescript": "7.0.2"
14:   },
15:   "module": "src/index.js"
16: }
```

</details>

**`read` · 2026-12-09T20:57:16.331Z · completed, 17 ms**


```
{
  "path": "frontend/src/features/filings/services/filings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/src/features/filings/services/filings.ts, lines 1-16
1: import { createFiling, type Filing } from './filings.domain'
2: import { isFilingsResponseDTO } from './filings.dto'
3: 
4: export async function getFilings(ticker: string): Promise<Filing[]> {
5:   const response = await fetch(`/companies/${encodeURIComponent(ticker)}/filings`)
6:   if (!response.ok) {
7:     throw new Error(`Failed to fetch filings for ${ticker}: HTTP ${response.status}`)
8:   }
9: 
10:   const payload = await response.json()
11:   if (!isFilingsResponseDTO(payload)) {
12:     throw new Error(`Invalid filings response for ${ticker}`)
13:   }
14: 
15:   return payload.data.map((dto) => createFiling(dto))
16: }
```

</details>

**`read` · 2026-12-09T20:57:16.337Z · completed, 12 ms**


```
{
  "path": "backend"
}
```


<details><summary>Recorded result</summary>

```
Read directory backend, entries 1-6
node_modules/
src/
.gitignore
package.json
README.md
tsconfig.json
```

</details>

**`read` · 2026-12-09T20:57:16.342Z · completed, 8 ms**


```
{
  "path": "backend/src/clients/sec-client.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/clients/sec-client.ts, lines 1-67
1: type CompanyTicker = {
2:   cik_str: number;
3:   ticker: string;
4:   title: string;
5: };
6: 
7: export interface SecRecentFilings {
8:   accessionNumber: string[];
9:   filingDate: string[];
10:   reportDate: string[];
11:   form: string[];
12: }
13: 
14: export interface SecSubmissionFile {
15:   name: string;
16:   filingCount: number;
17:   filingFrom: string;
18:   filingTo: string;
19: }
20: 
21: interface Filings {
22:   recent: SecRecentFilings;
23: }
24: 
25: interface CompanySubmission {
26:   cik: string;
27:   name: string;
28:   filings: Filings;
29: }
30: 
31: export function secClient() {
32:   async function getCompanyTickers(): Promise<Record<string, CompanyTicker>> {
33:     const url = new URL("/files/company_tickers.json", "https://www.sec.gov");
34: 
35:     const response = await fetch(url, {
36:       headers: {
37:         "User-Agent": "MyApp [email omitted]",
38:         "Accept": "application/json",
39:       },
40:     });
41:     if (!response.ok) {
42:       throw new Error(`SEC company tickers request failed: ${response.status}`);
43:     }
44: 
45:     return response.json();
46:   }
47: 
48:   async function getCompanySubmissions(cik: number): Promise<CompanySubmission> {
49:     const paddedCik = String(cik).padStart(10, "0");
50: 
51:     const url = new URL(`/submissions/CIK${paddedCik}.json`, "https://data.sec.gov");
52: 
53:     const response = await fetch(url, {
54:       headers: {
55:         "User-Agent": "MyApp [email omitted]",
56:         "Accept": "application/json",
57:       },
58:     });
59:     if (!response.ok) {
60:       throw new Error(`SEC submissions request for CIK ${cik} failed: ${response.status}`);
61:     }
62: 
63:     return response.json();
64:   }
65: 
66:   return { getCompanyTickers, getCompanySubmissions };
67: }
```

</details>

**`patch` · 2026-12-09T20:57:20.992Z · completed, 9 ms**


```
*** Begin Patch
*** Update File: backend/src/routes/filings.ts
@@
-  // add handle service error.
-  // add envelope
-  ({ params }) => getFilings(params.ticker),
+  async ({ params, status }) => {
+    const response = await getFilings(params.ticker);
+    if ("error" in response) {
+      return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
+    }
+
+    return { data: response.result };
+  },
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M backend/src/routes/filings.ts
```

</details>

**`shell` · 2026-12-09T20:57:27.400Z · completed, exit 0, 123 ms**


```
{
  "command": "bun run tsc --noEmit",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**`shell` · 2026-12-09T20:57:27.405Z · completed, exit 0, 75 ms**


```
{
  "command": "bun -e 'import assert from \"node:assert/strict\"; import { filings } from \"./src/routes/filings\"; globalThis.fetch = async url => Response.json(url.pathname.includes(\"tickers\") ? {0:{ticker:\"ABC\",cik_str:1}} : {filings:{recent:{accessionNumber:[],form:[],filingDate:[],reportDate:[]}}}); for (const [ticker, code, body] of [[\"ABC\",200,{data:[]}],[\"XYZ\",404,{error:{message:\"No company found for ticker XYZ\",type:\"NOT_FOUND\"}}]]) { const r = await filings.handle(new Request(`http://localhost/companies/${ticker}/filings`)); assert.equal(r.status,code); assert.deepEqual(await r.json(),body); }'",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**Assistant · 2026-12-09T20:57:27.536Z**

Updated `backend/src/routes/filings.ts` to return successful responses as `{ data: [...] }`, matching the frontend’s expected envelope. `NOT_FOUND` service errors now return HTTP 404; other returned service errors use HTTP 500. Both preserve the `{ error: { type, message } }` body.

Verified the 200 and 404 responses with mocked SEC data. The backend type check passed.
