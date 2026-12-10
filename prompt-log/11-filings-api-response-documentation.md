# Filings API response documentation

[Reviewer index](../PROMPT-LOG.md) · Session `ses_d9f8c55eeffeSiF3zY7AOfCDrc`

Opened 2026-12-10T14:55:22.653Z · Last updated 2026-12-10T14:56:00.367Z

## Prompt 1 · 2026-12-10T14:55:22.679Z


```
The openapi does not show the api responses

@backend/src/routes/filings.ts 
```


**`skill` · 2026-12-10T14:55:26.291Z · completed, 8 ms**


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

**`glob` · 2026-12-10T14:55:26.298Z · completed, 12 ms**


```
{
  "pattern": "backend/src/**/*.ts"
}
```


<details><summary>Recorded result</summary>

```
./backend/src/services/filings/get-filings.ts
./backend/src/services/filings/private/map-filings.ts
./backend/src/routes/filings.ts
./backend/src/index.ts
./backend/src/pagination.ts
./backend/src/clients/sec-client.ts
```

</details>

**`glob` · 2026-12-10T14:55:26.302Z · completed, 10 ms**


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

**`shell` · 2026-12-10T14:55:29.227Z · completed, exit 0, 68 ms**


```
cat backend/src/{pagination,index}.ts backend/src/services/filings/{get-filings,private/map-filings}.ts backend/package.json
```


<details><summary>Recorded result</summary>

```
import { t } from "elysia";

export const paginationQuery = t.Object({
  "page[number]": t.Optional(t.Integer({ minimum: 1, maximum: Number.MAX_SAFE_INTEGER })),
  "page[size]": t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
});

/**
 * Returns a page of items and its navigation links.
 * `page[number]` is one-based and defaults to 1. `page[size]` defaults to 25 items
 * per page and accepts values from 1 to 100. Either parameter may be omitted independently.
 */
export function paginate<T>(
  items: readonly T[],
  query: typeof paginationQuery.static,
  requestUrl: string,
) {
  const page = query["page[number]"] ?? 1;
  const size = query["page[size]"] ?? 25;
  const lastPage = Math.max(1, Math.ceil(items.length / size));
  const start = (page - 1) * size;

  function pageLink(number: number) {
    const url = new URL(requestUrl);
    url.searchParams.set("page[number]", String(number));
    url.searchParams.set("page[size]", String(size));
    return url.href;
  }

  return {
    data: items.slice(start, start + size),
    links: {
      self: requestUrl,
      first: pageLink(1),
      last: pageLink(lastPage),
      prev: page > 1 ? pageLink(Math.min(page - 1, lastPage)) : null,
      next: page < lastPage ? pageLink(page + 1) : null,
    },
  };
}
import { openapi } from "@elysia/openapi";
import { Elysia } from "elysia";
import { filings } from "./routes/filings";

const app = new Elysia()
  .use(openapi())
  .use(filings)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
import { secClient } from "../../clients/sec-client";
import { mapFilings, type Filing } from "./private/map-filings";

interface ServiceError {
  error: {
    message: string;
    type: string;
  };
}

interface ServiceResult<T> {
  result: T;
}

export async function getFilings(ticker: string): Promise<ServiceError | ServiceResult<Filing[]>> {
  const sec = secClient();
  const companies = await sec.getCompanyTickers();
  const company = Object.values(companies).find((entry) => entry.ticker === ticker);
  if (!company) {
    return {
      error: {
        message: `No company found for ticker ${ticker}`,
        type: "NOT_FOUND",
      },
    };
  }

  const companySubmissions = await sec.getCompanySubmissions(company.cik_str);
  return { result: mapFilings(companySubmissions.filings.recent) };
}
import type { SecRecentFilings } from "../../../clients/sec-client";

export interface Filing {
  accessionNumber: string;
  filingDate: string;
  reportDate: string;
  form: string;
};

export function mapFilings(recent: SecRecentFilings): Filing[] {
  return recent.accessionNumber.map((accessionNumber, index) => ({
    accessionNumber,
    filingDate: recent.filingDate[index],
    reportDate: recent.reportDate[index],
    form: recent.form[index],
  }));
}
{
  "name": "backend",
  "version": "1.0.50",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "bun run --watch src/index.ts"
  },
  "dependencies": {
    "@elysia/openapi": "1.4.17",
    "elysia": "1.4.32"
  },
  "devDependencies": {
    "bun-types": "1.4.5",
    "typescript": "7.0.2"
  },
  "module": "src/index.js"
}

```

</details>

**`shell` · 2026-12-10T14:55:31.734Z · completed, exit 0, 80 ms**


```
ls -a backend && cat backend/src/routes/filings.ts && git status --short
```


<details><summary>Recorded result</summary>

```
.
..
.gitignore
node_modules
package.json
README.md
src
tsconfig.json
import { Elysia, t } from "elysia";
import { paginate, paginationQuery } from "../pagination";
import { getFilings } from "../services/filings/get-filings";

export const filings = new Elysia().get(
  "/companies/:ticker/filings",
  async ({ params, query, request, status }) => {
    const response = await getFilings(params.ticker.toUpperCase());

    if ("error" in response) {
      return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
    }

    return paginate(response.result, query, request.url);
  },
  {
    params: t.Object({
      ticker: t.String({ minLength: 1 }),
    }),
    query: paginationQuery,
    error({ code, error, status }) {
      if (code === "VALIDATION" && error.type !== "params") {
        return status(400, { errors: [{ status: "400", title: "Invalid pagination query" }] });
      }
    },
  }
);
?? NOTES.md
?? foo.json

```

</details>

**`patch` · 2026-12-10T14:55:39.654Z · completed, 3 ms**


```
*** Begin Patch
*** Update File: backend/src/routes/filings.ts
@@
 import { getFilings } from "../services/filings/get-filings";
 
+const serviceError = t.Object({
+  error: t.Object({ message: t.String(), type: t.String() }),
+});
+
@@
     query: paginationQuery,
+    response: {
+      200: t.Object({
+        data: t.Array(t.Object({
+          accessionNumber: t.String(),
+          filingDate: t.String(),
+          reportDate: t.String(),
+          form: t.String(),
+        })),
+        links: t.Object({
+          self: t.String(),
+          first: t.String(),
+          last: t.String(),
+          prev: t.Nullable(t.String()),
+          next: t.Nullable(t.String()),
+        }),
+      }),
+      400: t.Object({
+        errors: t.Array(t.Object({ status: t.Literal("400"), title: t.String() })),
+      }),
+      404: serviceError,
+      500: serviceError,
+    },
@@
-      if (code === "VALIDATION" && error.type !== "params") {
+      if (code === "VALIDATION" && error.type === "query") {
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M backend/src/routes/filings.ts
```

</details>

**`shell` · 2026-12-10T14:55:47.149Z · completed, exit 0, 157 ms**


```
{
  "command": "bun x --no-install tsc --noEmit",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**`shell` · 2026-12-10T14:55:47.153Z · completed, exit 0, 107 ms**


```
{
  "command": "bun -e 'import { openapi } from \"@elysia/openapi\"; import { Elysia } from \"elysia\"; import { filings } from \"./src/routes/filings\"; const app = new Elysia().use(openapi()).use(filings); const spec = await (await app.handle(new Request(\"http://localhost/openapi/json\"))).json(); const responses = spec.paths[\"/companies/{ticker}/filings\"].get.responses; for (const code of [200,400,404,500]) console.log(code, Object.keys(responses[code].content[\"application/json\"].schema.properties)); const invalid = await app.handle(new Request(\"http://localhost/companies/AAPL/filings?page[size]=0\")); console.log(invalid.status, await invalid.text())'",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
200 [ "data", "links" ]
400 [ "errors" ]
404 [ "error" ]
500 [ "error" ]
422 {
  "type": "validation",
  "on": "property",
  "property": "root",
  "message": "Expected integer to be greater or equal to 1",
  "summary": "Expected integer to be greater or equal to 1",
  "found": 0,
  "errors": [
    {
      "summary": "Expected integer to be greater or equal to 1",
      "type": 25,
      "schema": {
        "minimum": 1,
        "maximum": 100,
        "type": "integer"
      },
      "path": "",
      "value": 0,
      "message": "Expected integer to be greater or equal to 1",
      "errors": []
    }
  ]
}

```

</details>

**`patch` · 2026-12-10T14:55:51.108Z · completed, 6 ms**


```
*** Begin Patch
*** Update File: backend/src/routes/filings.ts
@@
-      if (code === "VALIDATION" && error.type === "query") {
+      if (code === "VALIDATION" && error.type !== "params" && error.type !== "response") {
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M backend/src/routes/filings.ts
```

</details>

**`shell` · 2026-12-10T14:55:55.688Z · completed, exit 0, 138 ms**


```
{
  "command": "bun x --no-install tsc --noEmit",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**`shell` · 2026-12-10T14:55:55.696Z · completed, exit 0, 87 ms**


```
{
  "command": "bun -e 'import {filings} from \"./src/routes/filings\"; const r = await filings.handle(new Request(\"http://localhost/companies/AAPL/filings?page[size]=0\")); console.log(r.status, await r.text()); if (r.status !== 400) process.exit(1)'",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
400 {"errors":[{"status":"400","title":"Invalid pagination query"}]}

```

</details>

**Assistant · 2026-12-10T14:55:55.840Z**

`GET /companies/{ticker}/filings` now shows response schemas in OpenAPI for the paginated filings list (`200`), invalid pagination (`400`), and service errors (`404`, `500`).

Verified all four schemas in `/openapi/json`, confirmed invalid pagination still returns the documented `400` body, and passed the backend TypeScript check.
