# Case-insensitive ticker symbols in filings routes

[Reviewer index](../PROMPT-LOG.md) · Session `ses_d9f96b62effel92U0Q7Ntu8RgE`

Opened 2026-12-10T14:44:02.686Z · Last updated 2026-12-10T14:44:17.826Z

## Prompt 1 · 2026-12-10T14:44:02.702Z


```
@backend/src/routes/filings.ts 

allow ticker to be lowercased too, e.g. both are fine AAPL aapl
```


**`skill` · 2026-12-10T14:44:07.138Z · completed, 23 ms**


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

**`read` · 2026-12-10T14:44:07.142Z · completed, 29 ms**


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

**`read` · 2026-12-10T14:44:07.149Z · completed, 23 ms**


```
{
  "path": "backend/src/routes/filings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/routes/filings.ts, lines 1-27
1: import { Elysia, t } from "elysia";
2: import { paginate, paginationQuery } from "../pagination";
3: import { getFilings } from "../services/filings/getFilings";
4: 
5: export const filings = new Elysia().get(
6:   "/companies/:ticker/filings",
7:   async ({ params, query, request, status }) => {
8:     const response = await getFilings(params.ticker);
9: 
10:     if ("error" in response) {
11:       return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
12:     }
13: 
14:     return paginate(response.result, query, request.url);
15:   },
16:   {
17:     params: t.Object({
18:       ticker: t.String({ minLength: 1 }),
19:     }),
20:     query: paginationQuery,
21:     error({ code, error, status }) {
22:       if (code === "VALIDATION" && error.type !== "params") {
23:         return status(400, { errors: [{ status: "400", title: "Invalid pagination query" }] });
24:       }
25:     },
26:   }
27: );
```

</details>

**`read` · 2026-12-10T14:44:07.157Z · completed, 16 ms**


```
{
  "path": "backend/package.json"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/package.json, lines 1-17
1: {
2:   "name": "backend",
3:   "version": "1.0.50",
4:   "scripts": {
5:     "test": "echo \"Error: no test specified\" && exit 1",
6:     "dev": "bun run --watch src/index.ts"
7:   },
8:   "dependencies": {
9:     "@elysia/openapi": "1.4.17",
10:     "elysia": "1.4.32"
11:   },
12:   "devDependencies": {
13:     "bun-types": "1.4.5",
14:     "typescript": "7.0.2"
15:   },
16:   "module": "src/index.js"
17: }
```

</details>

**`glob` · 2026-12-10T14:44:07.158Z · completed, 27 ms**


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

**`patch` · 2026-12-10T14:44:10.248Z · completed, 10 ms**


```
*** Begin Patch
*** Update File: backend/src/routes/filings.ts
@@
-    const response = await getFilings(params.ticker);
+    const response = await getFilings(params.ticker.toUpperCase());
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M backend/src/routes/filings.ts
```

</details>

**`glob` · 2026-12-10T14:44:14.178Z · completed, 24 ms**


```
{
  "pattern": "backend/**/*test*.ts"
}
```


<details><summary>Recorded result</summary>

```
No files found
```

</details>

**`shell` · 2026-12-10T14:44:14.183Z · completed, exit 0, 52 ms**


```
git diff --check -- backend/src/routes/filings.ts
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**Assistant · 2026-12-10T14:44:14.250Z**

The filings route now uppercases the ticker before lookup, so `/companies/aapl/filings` and `/companies/AAPL/filings` resolve to the same company.
