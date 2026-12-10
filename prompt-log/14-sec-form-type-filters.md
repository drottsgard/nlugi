# SEC form type filters

[Reviewer index](../PROMPT-LOG.md) · Session `ses_d9e8ff8fdffekOs3jQM9j54RGg`

Opened 2026-12-10T19:31:01.566Z · Last updated 2026-12-10T19:38:08.496Z

## Prompt 1 · 2026-12-10T19:31:01.895Z


```
I want to add a filter for form type, such as 10-K, 10-Q, 8-K and more.

Is there a set define of forms types?
```


**`read` · 2026-12-10T19:31:05.340Z · completed, 12 ms**


```
{
  "path": "."
}
```


<details><summary>Recorded result</summary>

```
Read directory ., entries 1-10
.git/
backend/
frontend/
node_modules/
.gitignore
bun.lock
foo.json
NOTES.md
package.json
README.md
```

</details>

**`webfetch` · 2026-12-10T19:31:05.349Z · completed, 1270 ms**


```
{
  "url": "https://www.sec.gov/forms",
  "format": "text"
}
```


<details><summary>Recorded result</summary>

```
SEC.gov | Forms Index
    
    
    
    
    
    
    
        
    




    


  
  

        
      Skip to search field
    

    
      Skip to main content
    

    

      
    

    
  
    
  
    
      
        
          
        
        
          An official website of the United States government
          Here’s how you know
        
        
          Here’s how you know
        
      
    
    
      
        
          
          
            
              
                Official websites use .gov
              
              
                              A .gov website belongs to an official government organization in the United States.
                          
          
        
        
          
          
            
              
                Secure .gov websites use HTTPS
              
                  
              A lock
              (LockA locked padlock)
              or https:// means you’ve safely connected to the .gov website. Share sensitive information only on official, secure websites.
            
          
        
      
    
  


  


  

        
      
                
                    SEC homepage
          
          
        
      

                  
        Menu
        
      
    

        
      
                
          
            
          
        

                
          Close
          
        
      

            
  


  


  
    Search SEC.gov & EDGAR
    
        
    
  
    
      Search
    
  




                      
      
        
  
                  
    
          
      
            
                  
            Search Filings
          
        
                    
        
  
                    
      
               
          Search Filings
        
      
            
    
          
      
            
        
                            Full Text Search
              
          
      
            
        
                            Latest Filings
              
          
      
            
        
                            Mutual Fund Search
              
          
      
            
        
                            Variable Insurance Products Search
              
          
      
            
        
                            SIC Codes
              
          
      
  
[… excerpt shortened …]
         
          
              
    
  



  

          
                      
              Stay connected. Sign up for email updates.
                

  
  
  
  Your email address
  
  Sign Up


            
                            
          
                
                    
        
                
                      
              
                X
                
  

              
            
                                
              
                Facebook
                
  

              
            
                    
            
              Instagram
              
  

            
          
                      
              
                RSS 
                
  

              
            
                                
              
                YouTube
                
  

              
            
                              
            
              Email Updates
```

</details>

**`grep` · 2026-12-10T19:31:08.715Z · completed, 30 ms**


```
{
  "pattern": "formType|form_type|10-K",
  "path": "backend",
  "limit": 18
}
```


<details><summary>Recorded result</summary>

```
No matches found
```

</details>

**`grep` · 2026-12-10T19:31:13.320Z · completed, 18 ms**


```
{
  "pattern": "form",
  "path": "backend",
  "limit": 12
}
```


<details><summary>Recorded result</summary>

```
Found 6 matches
./backend/src/services/filings/private/map-filings.ts:
  Line 7:   form: string;

  Line 15:     form: recent.form[index],


./backend/src/routes/filings.ts:
  Line 13:   form: t.String(),


./backend/src/clients/sec-client.ts:
  Line 11:   form: string[];


./backend/tsconfig.json:
  Line 25:     // "moduleDetection": "auto",                        /* Control what method is used to detect module-format JS files. */

  Line 57:     // "downlevelIteration": true,                       /* Emit more compliant, but verbose and less performant JavaScript for iteration. */

```

</details>

**`grep` · 2026-12-10T19:31:13.327Z · completed, 14 ms**


```
{
  "pattern": "formType|form_type|10-K|filing\\.form",
  "path": "frontend",
  "limit": 10
}
```


<details><summary>Recorded result</summary>

```
Found 1 matches
./frontend/src/features/filings/components/filings-app.tsx:
  Line 76:             <strong>Form {filing.form}</strong>

```

</details>

**Assistant · 2026-12-10T19:31:13.363Z**

Yes. EDGAR uses **SEC-defined submission type codes**: `10-K` for an annual report, `10-Q` for a quarterly report, `8-K` for a current report, and many others. The [SEC Forms Index](https://www.sec.gov/forms) describes the forms, but it omits schedules and some other submissions, so it isn’t a complete list of values you’ll see in filing data.

For this app, I’d **populate the filter from the distinct `filing.form` values in the company’s filings**. The backend already passes through the SEC’s code in `backend/src/services/filings/private/map-filings.ts`. That lets you show friendly labels like “10-K — Annual report” for common types while keeping every other code selectable without maintaining an enum.

One detail: `10-K/A` is an amendment and has its own code. I’d use exact matches so selecting `10-K` shows annual reports and selecting `10-K/A` shows amendments.

## Prompt 2 · 2026-12-10T19:33:00.789Z


```
That would not let the user set the filter a head of time.

Example:

As a user, I want to look at 10-K filings for SPOT
```


**`read` · 2026-12-10T19:33:05.646Z · completed, 44 ms**


```
{
  "path": "frontend/src/features/filings/components/filings-app.tsx"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/src/features/filings/components/filings-app.tsx, lines 1-102
1: import { useQuery } from "@tanstack/react-query";
2: import { useState } from "react";
3: import { useFilingsQueries } from "../queries/use-filings-queries";
4: import type { FilingSort } from "../services/filings";
5: import styles from "./filings-app.module.css";
6: 
7: export function FilingsApp() {
8:   const [ticker, setTicker] = useState("");
9: 
10:   return (
11:     <main className={styles.page}>
12:       <h1>Company filings</h1>
13:       <form
14:         className={styles.controls}
15:         onSubmit={(event) => {
16:           event.preventDefault();
17:           const symbol = new FormData(event.currentTarget).get("ticker");
18:           if (typeof symbol === "string")
19:             setTicker(symbol.trim().toUpperCase());
20:         }}
21:       >
22:         <label htmlFor="ticker">Company ticker</label>
23:         <input
24:           id="ticker"
25:           name="ticker"
26:           placeholder="e.g. AAPL"
27:           required
28:           pattern=".*\S.*"
29:         />
30:         <button type="submit">View filings</button>
31:       </form>
32:       {ticker && <FilingsList key={ticker} ticker={ticker} />}
33:     </main>
34:   );
35: }
36: 
37: function FilingsList({ ticker }: { ticker: string }) {
38:   const { filingsQuery } = useFilingsQueries();
39:   const [page, setPage] = useState(1);
40:   const [sort, setSort] = useState<FilingSort>("-filingDate");
41:   const query = useQuery(filingsQuery(ticker, page, sort));
42: 
43:   if (query.isPending)
44:     return <p role="status">Loading filings for {ticker}…</p>;
45:   if (query.isError)
46:     return (
47:       <p role="alert">
48:         Could not load filings for {ticker}: {query.error.message}
49:         {page > 1 && (
50:           <button onClick={() => setPage(1)}>Back to first page</button>
51:         )}
52:       </p>
53:     );
54:   if (!query.data.filings.length && page === 1)
55:     return <p>No filings found for {ticker}.</p>;
56: 
57:   return (
58:     <section>
59:       <h2>{ticker} filings</h2>
60:       <label className={styles.controls}>
61:         Sort filings by filing date
62:         <select
63:           value={sort}
64:           onChange={(event) => {
65:             setSort(event.target.value === "fili
[… excerpt shortened …]
          <strong>Form {filing.form}</strong>
77:             <span>Filed {filing.filingDate}</span>
78:             <span>Report date: {filing.reportDate || "—"}</span>
79:             <span>Accession: {filing.accessionNumber}</span>
80:           </li>
81:         ))}
82:       </ul>
83:       <nav className={styles.controls} aria-label="Filings pagination">
84:         <button
85:           disabled={query.isPlaceholderData || !query.data.hasPrevious}
86:           onClick={() => setPage(page - 1)}
87:         >
88:           Previous
89:         </button>
90:         <span role="status">
91:           {query.isPlaceholderData ? `Loading page ${page}…` : `Page ${page}`}
92:         </span>
93:         <button
94:           disabled={query.isPlaceholderData || !query.data.hasNext}
95:           onClick={() => setPage(page + 1)}
96:         >
97:           Next
98:         </button>
99:       </nav>
100:     </section>
101:   );
102: }
```

</details>

**`read` · 2026-12-10T19:33:05.672Z · completed, 17 ms**


```
{
  "path": "backend/src/routes/filings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/routes/filings.ts, lines 1-66
1: import { Elysia, t } from "elysia";
2: import { paginate, paginationQuery } from "../pagination";
3: import { getFilings } from "../services/filings/get-filings";
4: 
5: const serviceError = t.Object({
6:   error: t.Object({ message: t.String(), type: t.String() }),
7: });
8: 
9: const filing = t.Object({
10:   accessionNumber: t.String(),
11:   filingDate: t.String(),
12:   reportDate: t.String(),
13:   form: t.String(),
14: });
15: 
16: export const filings = new Elysia().get(
17:   "/companies/:ticker/filings",
18:   async ({ params, query, request, status }) => {
19:     const { sort } = query;
20: 
21:     if (sort !== undefined && sort !== "filingDate" && sort !== "-filingDate") {
22:       return status(400, { errors: [{ status: "400", title: "Sort must be filingDate or -filingDate" }] });
23:     }
24: 
25:     const response = await getFilings(params.ticker.toUpperCase(), sort);
26: 
27:     if ("error" in response) {
28:       return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
29:     }
30: 
31:     return paginate(response.result, query, request.url);
32:   },
33:   {
34:     params: t.Object({
35:       ticker: t.String({ minLength: 1 }),
36:     }),
37:     query: t.Object({
38:       ...paginationQuery.properties,
39:       sort: t.Optional(t.String({
40:         description: "Use filingDate for oldest first or -filingDate for newest first.",
41:       })),
42:     }),
43:     response: {
44:       200: t.Object({
45:         data: t.Array(filing),
46:         links: t.Object({
47:           self: t.String(),
48:           first: t.String(),
49:           last: t.String(),
50:           prev: t.Nullable(t.String()),
51:           next: t.Nullable(t.String()),
52:         }),
53:       }),
54:       400: t.Object({
55:         errors: t.Array(t.Object({ status: t.Literal("400"), title: t.String() })),
56:       }),
57:       404: serviceError,
58:       500: serviceError,
59:     },
60:     error({ code, error, status }) {
61:       if (code === "VALIDATION" && error.type !== "params" && error.type !== "response") {
62:         return status(400, { errors: [{ status: "400", title: "Invalid pagination query" }] });
63:       }
64:     },
65:   }
66: );
```

</details>

**`skill` · 2026-12-10T19:33:05.677Z · completed, 7 ms**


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

**`glob` · 2026-12-10T19:33:05.680Z · completed, 23 ms**


```
{
  "pattern": "{backend,frontend}/src/**/*"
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
./frontend/src/assets/react.svg
./frontend/src/assets/vite.svg
./frontend/src/assets/hero.png
./frontend/src/index.css
./frontend/src/app.css
./frontend/src/features/filings/services/filings.dto.ts
./frontend/src/features/filings/services/filings.domain.ts
./frontend/src/features/filings/services/filings.ts
./frontend/src/features/filings/components/filings-app.module.css
./frontend/src/features/filings/components/filings-app.tsx
./frontend/src/features/filings/queries/filings-query-keys.ts
./frontend/src/features/filings/queries/use-filings-queries.ts
./frontend/src/main.tsx
./frontend/src/app.tsx
```

</details>

**`skill` · 2026-12-10T19:33:11.528Z · completed, 22 ms**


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

**`read` · 2026-12-10T19:33:11.536Z · completed, 22 ms**


```
{
  "path": "frontend/src/features/filings/queries/use-filings-queries.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/src/features/filings/queries/use-filings-queries.ts, lines 1-15
1: import { keepPreviousData, queryOptions } from "@tanstack/react-query";
2: import { getFilings, type FilingSort } from "../services/filings";
3: import { filingsQueryKeys } from "./filings-query-keys";
4: 
5: export function useFilingsQueries() {
6:   const filingsQuery = (ticker: string, page: number, sort: FilingSort) => {
7:     return queryOptions({
8:       queryKey: filingsQueryKeys.list(ticker, page, sort),
9:       queryFn: () => getFilings(ticker, page, sort),
10:       placeholderData: keepPreviousData,
11:     });
12:   };
13: 
14:   return { filingsQuery };
15: }
```

</details>

**`read` · 2026-12-10T19:33:11.544Z · completed, 16 ms**


```
{
  "path": "frontend/src/features/filings/queries/filings-query-keys.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/src/features/filings/queries/filings-query-keys.ts, lines 1-7
1: import type { FilingSort } from "../services/filings";
2: 
3: export const filingsQueryKeys = {
4:   all: () => ["filings"] as const,
5:   list: (ticker: string, page: number, sort: FilingSort) =>
6:     [...filingsQueryKeys.all(), "list", ticker, page, sort] as const,
7: };
```

</details>

**`read` · 2026-12-10T19:33:11.547Z · completed, 14 ms**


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

**`read` · 2026-12-10T19:33:11.552Z · completed, 8 ms**


```
{
  "path": "frontend/package.json"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/package.json, lines 1-26
1: {
2:   "name": "frontend",
3:   "private": true,
4:   "version": "0.0.0",
5:   "type": "module",
6:   "scripts": {
7:     "dev": "vite",
8:     "build": "tsc -b && vite build",
9:     "lint": "oxlint",
10:     "preview": "vite preview"
11:   },
12:   "dependencies": {
13:     "@tanstack/react-query": "^5.108.7",
14:     "react": "^19.3.1",
15:     "react-dom": "^19.3.1"
16:   },
17:   "devDependencies": {
18:     "@types/node": "^26.6.6",
19:     "@types/react": "^19.3.0",
20:     "@types/react-dom": "^19.3.0",
21:     "@vitejs/plugin-react": "^6.3.0",
22:     "oxlint": "^1.94.0",
23:     "typescript": "~7.0.2",
24:     "vite": "^8.4.0"
25:   }
26: }
```

</details>

**`read` · 2026-12-10T19:33:11.555Z · completed, 7 ms**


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

**`subagent` · 2026-12-10T19:33:14.596Z · completed, 5 ms**


```
{
  "agent": "tanstack-query",
  "description": "Wire form query parameter",
  "prompt": "Implement frontend query key, query factory and frontend service changes only for optional trailing form string; send form query param when nonempty. Parent handles UI and backend."
}
```


<details><summary>Recorded result</summary>

```
[Result body omitted.]
```

</details>

**`read` · 2026-12-10T19:33:18.586Z · completed, 19 ms**


```
{
  "path": "backend/src/pagination.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/pagination.ts, lines 1-40
1: import { t } from "elysia";
2: 
3: export const paginationQuery = t.Object({
4:   "page[number]": t.Optional(t.Integer({ minimum: 1, maximum: Number.MAX_SAFE_INTEGER })),
5:   "page[size]": t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
6: });
7: 
8: /**
9:  * Returns a page of items and its navigation links.
10:  * `page[number]` is one-based and defaults to 1. `page[size]` defaults to 25 items
11:  * per page and accepts values from 1 to 100. Either parameter may be omitted independently.
12:  */
13: export function paginate<T>(
14:   items: readonly T[],
15:   query: typeof paginationQuery.static,
16:   requestUrl: string,
17: ) {
18:   const page = query["page[number]"] ?? 1;
19:   const size = query["page[size]"] ?? 25;
20:   const lastPage = Math.max(1, Math.ceil(items.length / size));
21:   const start = (page - 1) * size;
22: 
23:   function pageLink(number: number) {
24:     const url = new URL(requestUrl);
25:     url.searchParams.set("page[number]", String(number));
26:     url.searchParams.set("page[size]", String(size));
27:     return url.href;
28:   }
29: 
30:   return {
31:     data: items.slice(start, start + size),
32:     links: {
33:       self: requestUrl,
34:       first: pageLink(1),
35:       last: pageLink(lastPage),
36:       prev: page > 1 ? pageLink(Math.min(page - 1, lastPage)) : null,
37:       next: page < lastPage ? pageLink(page + 1) : null,
38:     },
39:   };
40: }
```

</details>

**`read` · 2026-12-10T19:33:18.594Z · completed, 12 ms**


```
{
  "path": "backend/src/services/filings/get-filings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/services/filings/get-filings.ts, lines 1-38
1: import { secClient } from "../../clients/sec-client";
2: import { mapFilings, type Filing } from "./private/map-filings";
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
15: export async function getFilings(
16:   ticker: string,
17:   sort?: "filingDate" | "-filingDate",
18: ): Promise<ServiceError | ServiceResult<Filing[]>> {
19:   const sec = secClient();
20:   const companies = await sec.getCompanyTickers();
21:   const company = Object.values(companies).find((entry) => entry.ticker === ticker);
22:   if (!company) {
23:     return {
24:       error: {
25:         message: `No company found for ticker ${ticker}`,
26:         type: "NOT_FOUND",
27:       },
28:     };
29:   }
30: 
31:   const companySubmissions = await sec.getCompanySubmissions(company.cik_str);
32:   const filings = mapFilings(companySubmissions.filings.recent);
33:   if (sort) {
34:     const direction = sort === "-filingDate" ? -1 : 1;
35:     filings.sort((a, b) => direction * a.filingDate.localeCompare(b.filingDate));
36:   }
37:   return { result: filings };
38: }
```

</details>

**`read` · 2026-12-10T19:33:18.600Z · completed, 8 ms**


```
{
  "path": "frontend/src/features/filings/components/filings-app.module.css"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/src/features/filings/components/filings-app.module.css, lines 1-33
1: .page {
2:   padding: clamp(1rem, 4vw, 3rem);
3:   text-align: left;
4: }
5: 
6: .controls {
7:   display: flex;
8:   flex-wrap: wrap;
9:   align-items: center;
10:   gap: 0.75rem;
11:   margin-bottom: 1.5rem;
12: }
13: 
14: .controls :is(input, button, select) {
15:   font: inherit;
16:   padding: 0.35rem 0.6rem;
17: }
18: 
19: .list {
20:   list-style: none;
21:   padding: 0;
22:   margin: 0;
23: }
24: 
25: .list li {
26:   display: grid;
27:   grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
28:   gap: 0.35rem 1rem;
29:   padding: 1rem 0;
30:   border-top: 1px solid var(--border);
31:   font-variant-numeric: tabular-nums;
32:   overflow-wrap: anywhere;
33: }
```

</details>

**`patch` · 2026-12-10T19:33:35.106Z · completed, 13 ms**


```
*** Begin Patch
*** Update File: frontend/src/features/filings/components/filings-app.tsx
@@
-  const [ticker, setTicker] = useState("");
+  const [search, setSearch] = useState<{ ticker: string; form: string }>();
@@
-          const symbol = new FormData(event.currentTarget).get("ticker");
-          if (typeof symbol === "string")
-            setTicker(symbol.trim().toUpperCase());
+          const fields = new FormData(event.currentTarget);
+          setSearch({
+            ticker: String(fields.get("ticker")).trim().toUpperCase(),
+            form: String(fields.get("form")).trim().toUpperCase(),
+          });
@@
-        <button type="submit">View filings</button>
+        <label htmlFor="form-type">Form type</label>
+        <input id="form-type" name="form" list="form-types" placeholder="All forms" />
+        <datalist id="form-types">
+          <option value="10-K">Annual report</option>
+          <option value="10-Q">Quarterly report</option>
+          <option value="8-K">Current report</option>
+          <option value="20-F">Foreign private issuer annual report</option>
+          <option value="6-K">Foreign private issuer report</option>
+          <option value="S-1">Registration statement</option>
+          <option value="4">Insider ownership changes</option>
+        </datalist>
+        <button type="submit">View filings</button>
@@
-      {ticker && <FilingsList key={ticker} ticker={ticker} />}
+      {search && <FilingsList key={JSON.stringify([search.ticker, search.form])} {...search} />}
@@
-function FilingsList({ ticker }: { ticker: string }) {
+function FilingsList({ ticker, form }: { ticker: string; form: string }) {
@@
-  const query = useQuery(filingsQuery(ticker, page, sort));
+  const query = useQuery(filingsQuery(ticker, page, sort, form));
@@
-    return <p>No filings found for {ticker}.</p>;
+    return <p>No {form && `${form} `}filings found for {ticker}.</p>;
@@
-      <h2>{ticker} filings</h2>
+      <h2>{ticker} {form && `${form} `}filings</h2>
*** Update File: backend/src/routes/filings.ts
@@
-    const response = await getFilings(params.ticker.toUpperCase(), sort);
+    const response = await getFilings(params.ticker.toUpperCase(), sort, query.form?.trim().toUpperCase());
@@
       ...paginationQuery.properties,
+      form: t.Optional(t.String({ description: "Exact EDGAR submission type, such as 10-K or 10-K/A." })),
*** Update File: backend/src/services/filings/get-filings.ts
@@
   sort?: "filingDate" | "-filingDate",
+  form?: string,
@@
-  const filings = mapFilings(companySubmissions.filings.recent);
+  const recent = mapFilings(companySubmissions.filings.recent);
+  const filings = form ? recent.filter((filing) => filing.form === form) : recent;
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M frontend/src/features/filings/components/filings-app.tsx
M backend/src/routes/filings.ts
M backend/src/services/filings/get-filings.ts
```

</details>

**`shell` · 2026-12-10T19:33:38.981Z · completed, exit 0, 155 ms**


```
{
  "command": "bunx tsc --noEmit",
  "workdir": "./backend"
}
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**`read` · 2026-12-10T19:33:38.989Z · completed, 18 ms**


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

**`read` · 2026-12-10T19:33:38.997Z · completed, 12 ms**


```
{
  "path": "backend/src/services/filings/private/map-filings.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/services/filings/private/map-filings.ts, lines 1-17
1: import type { SecRecentFilings } from "../../../clients/sec-client";
2: 
3: export interface Filing {
4:   accessionNumber: string;
5:   filingDate: string;
6:   reportDate: string;
7:   form: string;
8: };
9: 
10: export function mapFilings(recent: SecRecentFilings): Filing[] {
11:   return recent.accessionNumber.map((accessionNumber, index) => ({
12:     accessionNumber,
13:     filingDate: recent.filingDate[index],
14:     reportDate: recent.reportDate[index],
15:     form: recent.form[index],
16:   }));
17: }
```

</details>

**`shell` · 2026-12-10T19:33:47.430Z · completed, exit 0, 109 ms**


```
{
  "workdir": "./backend",
  "command": "bun -e 'import {filings} from \"./src/routes/filings\"; import assert from \"node:assert/strict\"; const forms=[\"8-K\",\"10-K/A\",\"10-K\",\"10-K\"]; globalThis.fetch=async url=>Response.json(String(url).includes(\"company_tickers\")?{0:{ticker:\"TEST\",cik_str:1}}:{filings:{recent:{form:forms,accessionNumber:[\"1\",\"2\",\"3\",\"4\"],reportDate:[],filingDate:forms.map(()=>\"2025-01-01\"),reportDate:forms.map(()=>\"\")}}}); async function get(q){const r=await filings.handle(new Request(`http://localhost/companies/TEST/filings?${q}`));assert.equal(r.status,200);return r.json()} const page=await get(\"form=10-k&page[size]=1\");assert.deepEqual(page.data.map(x=>x.accessionNumber),[\"3\"]);assert.equal(new URL(page.links.next).searchParams.get(\"form\"),\"10-k\");assert.equal((await get(new URL(page.links.next).search.slice(1))).data[0].accessionNumber,\"4\");assert.deepEqual((await get(\"form=20-F\")).data,[]);assert.equal((await get(\"\")).data.length,4);console.log(\"Form filtering and pagination passed\");'"
}
```


<details><summary>Recorded result</summary>

```
Form filtering and pagination passed

```

</details>

**Assistant · 2026-12-10T19:33:47.555Z**

You can now enter `SPOT`, choose `10-K`, and submit **View filings** in one search. The form filter is available before any company data loads. It suggests common forms and accepts any EDGAR submission code.

For Spotify specifically, its annual report is a `20-F`, so `SPOT` + `10-K` can return no matches. Select `20-F` to find its recent annual reports.

Filtering uses exact matches before pagination, so `10-K` and `10-K/A` stay distinct. Verified filtering, pagination, and empty results; typechecks, frontend lint, and the production build passed.

## Prompt 3 · 2026-12-10T19:37:16.620Z


```
It is unfortunately not all form types. Check @foo.json its got a lot of other forms. This is not viable solution.

Does edgar api have any other way to get the form types?
```


**`shell` · 2026-12-10T19:37:21.193Z · completed, exit 0, 72 ms**


```
jq '.filings.recent.form | unique | length' foo.json
```


<details><summary>Recorded result</summary>

```
34

```

</details>

**`websearch` · 2026-12-10T19:37:21.202Z · completed, 2011 ms**


```
{
  "query": "site:sec.gov EDGAR list submission types forms API machine readable form types EDGAR indexes Form Type master.idx APIs"
}
```


<details><summary>Recorded result</summary>

```
## [SEC.gov | Accessing EDGAR Data](https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data)

## Data APIs

Submissions by company and extracted XBRL data are available via RESTful APIs on data.sec.gov, offering JSON formatted data.

## Using the EDGAR index files

Indexes to all public filings are available from 1994Q3 through the present and located in the following browsable directories:

- /Archives/edgar/daily-index — daily index files through the current year;
- /Archives/edgar/full-index — full indexes offer a "bridge" between quarterly and daily indexes, compiling filings from the beginning of the current quarter through the previous business day. At the end of the quarter, the full index is rolled into a static quarterly index.

Each directory and all child subdirectories contain three files to assist in automated crawling of these directories. Note that these are not visible through directory browsing.

- index.html (the web browser would normally receive these)
- index.xml (an XML structured version of the same content)
- index.json (a JSON structured vision of the same content)

The EDGAR indexes list the following information for each filing:

- company name
- form type
- central index key (CIK)
- date filed
- file name (including folder path)

Four types of indexes are available:

- company — sorted by company name
- form — sorted by form type
- master — sorted by CIK number
- XBRL — list of submissions containing XBRL financial files, sorted by CIK number; these include Voluntary Filer Program submissions

The company, form, and master indexes contain the same information sorted differently.

## [https://www.sec.gov/Archives/edgar/full-index/master.idx](https://www.sec.gov/Archives/edgar/full-index/master.idx)

Description: Master Index of EDGAR Dissemination Feed
Last Data Received: December 9, 2026
Comments: [email omitted]
Anonymous FTP: ftp://ftp.sec.gov/edgar/
Cloud HTTP: https://www.sec.gov/Archives/

CIK|Company Name|Form Type|Date Filed|Filename
--------------------------------------------------------------------------------

## [SEC.gov | EDGAR Application Programming Interfaces (APIs)](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

NOTE—This page provides information on how developers may use application programming interfaces (
[… excerpt shortened …]
iew filer account information

12. Generate CCC

13. Create custom CCC

14. Verify filing credentials

...

## II. Submission API

The submission API will allow a filing to be submitted to EDGAR through the API. The filer
API token, user API token, and the filing submission will be required inputs. Optionally, filers
could also specify a login CIK if there is a delegation from the EDGAR account1 corresponding
to the login CIK to the filer API token EDGAR account/CIK. The submission API will process,
validate, and issue an accession number for each request. The filer’s custom filing application
should send the filer API token, user API token, and optional login CIK in the header of the
request and the EDGAR submission data in the body of the request as required inputs to the
submission API. The submission API will provide a success or failure message.

Additional information is provided in Figure B.

...

(Each EDGAR account has a unique
```

</details>

**Assistant · 2026-12-10T19:37:23.258Z**

EDGAR has **no documented public API endpoint that returns a global list of form types**. The [submissions API](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) returns filing history by company. I checked `foo.json`: Apple’s `filings.recent.form` alone has **34 distinct codes**, including `424B2`, `S-8 POS`, `CORRESP`, and both `SC 13G/A` and `SCHEDULE 13G/A`. The seven suggestions I added miss most of them.

For a filter users can set **before entering a ticker**, I’d build a searchable list from the SEC’s [EDGAR filing indexes](https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data). Each quarterly `master.idx` has a `Form Type` column across all filers. Collect its distinct values across historical quarters, refresh from the current quarter, and serve the resulting list with the app. Preserve the exact codes so older filings remain searchable.

That gives you **types actually used in public filings** over the period covered. For definitions of what filers can submit, the separate reference is the [EDGAR Filer Manual’s Index to Forms](https://www.sec.gov/info/edgar/forms/edgform.pdf). For your search filter, the filing indexes are the better fit.

## Prompt 4 · 2026-12-10T19:37:56.571Z


```
ok. revert the changes weve implemented
```


**`shell` · 2026-12-10T19:37:59.546Z · completed, exit 0, 62 ms**


```
git status --short
```


<details><summary>Recorded result</summary>

```
 M backend/src/routes/filings.ts
 M backend/src/services/filings/get-filings.ts
 M frontend/src/features/filings/components/filings-app.tsx
 M frontend/src/features/filings/queries/filings-query-keys.ts
 M frontend/src/features/filings/queries/use-filings-queries.ts
 M frontend/src/features/filings/services/filings.ts
?? NOTES.md
?? foo.json

```

</details>

**`shell` · 2026-12-10T19:37:59.554Z · completed, exit 0, 53 ms**


```
git diff HEAD -- backend/src/routes/filings.ts backend/src/services/filings/get-filings.ts frontend/src/features/filings
```


<details><summary>Recorded result</summary>

```
diff --git a/backend/src/routes/filings.ts b/backend/src/routes/filings.ts
index b461b71..b215701 100644
--- a/backend/src/routes/filings.ts
+++ b/backend/src/routes/filings.ts
@@ -22,7 +22,7 @@ export const filings = new Elysia().get(
       return status(400, { errors: [{ status: "400", title: "Sort must be filingDate or -filingDate" }] });
     }
 
-    const response = await getFilings(params.ticker.toUpperCase(), sort);
+    const response = await getFilings(params.ticker.toUpperCase(), sort, query.form?.trim().toUpperCase());
 
     if ("error" in response) {
       return status(response.error.type === "NOT_FOUND" ? 404 : 500, response);
@@ -36,6 +36,7 @@ export const filings = new Elysia().get(
     }),
     query: t.Object({
       ...paginationQuery.properties,
+      form: t.Optional(t.String({ description: "Exact EDGAR submission type, such as 10-K or 10-K/A." })),
       sort: t.Optional(t.String({
         description: "Use filingDate for oldest first or -filingDate for newest first.",
       })),
diff --git a/backend/src/services/filings/get-filings.ts b/backend/src/services/filings/get-filings.ts
index a7e3095..39cccaa 100644
--- a/backend/src/services/filings/get-filings.ts
+++ b/backend/src/services/filings/get-filings.ts
@@ -15,6 +15,7 @@ interface ServiceResult<T> {
 export async function getFilings(
   ticker: string,
   sort?: "filingDate" | "-filingDate",
+  form?: string,
 ): Promise<ServiceError | ServiceResult<Filing[]>> {
   const sec = secClient();
   const companies = await sec.getCompanyTickers();
@@ -29,7 +30,8 @@ export async function getFilings(
   }
 
   const companySubmissions = await sec.getCompanySubmissions(company.cik_str);
-  const filings = mapFilings(companySubmissions.filings.recent);
+  const recent = mapFilings(companySubmissions.filings.recent);
+  const filings = form ? recent.filter((filing) => filing.form === form) : recent;
   if (sort) {
     const direction = sort === "-filingDate" ? -1 : 1;
     filings.sort((a, b) => direction * a.filingDate.localeCompare(b.filingDate));
diff --git a/frontend/src/features/filings/components/filings-app.tsx b/frontend/src/features/filings/components/filings-app.tsx
index 84e89d5..9d7fae3 100644
--- a/frontend/src/features/filings/components/filings-app.tsx
+++ b/frontend/src/features/filings/components/filings-app.tsx
@@ -
[… excerpt shortened …]
ryKeys.list(ticker, page, sort),
-      queryFn: () => getFilings(ticker, page, sort),
+      queryKey: filingsQueryKeys.list(ticker, page, sort, form),
+      queryFn: () => getFilings(ticker, page, sort, form),
       placeholderData: keepPreviousData,
     });
   };
diff --git a/frontend/src/features/filings/services/filings.ts b/frontend/src/features/filings/services/filings.ts
index c41325f..00897ea 100644
--- a/frontend/src/features/filings/services/filings.ts
+++ b/frontend/src/features/filings/services/filings.ts
@@ -7,8 +7,10 @@ export async function getFilings(
   ticker: string,
   page: number,
   sort: FilingSort,
+  form = "",
 ): Promise<{ filings: Filing[]; hasPrevious: boolean; hasNext: boolean }> {
   const params = new URLSearchParams({ "page[number]": String(page), sort });
+  if (form) params.set("form", form);
   const response = await fetch(
     `/companies/${encodeURIComponent(ticker)}/filings?${params}`,
   );

```

</details>

**`shell` · 2026-12-10T19:38:03.092Z · completed, exit 0, 91 ms**


```
git restore -- backend/src/routes/filings.ts backend/src/services/filings/get-filings.ts frontend/src/features/filings/components/filings-app.tsx frontend/src/features/filings/queries/filings-query-keys.ts frontend/src/features/filings/queries/use-filings-queries.ts frontend/src/features/filings/services/filings.ts && git status --short
```


<details><summary>Recorded result</summary>

```
?? NOTES.md
?? foo.json

```

</details>

**Assistant · 2026-12-10T19:38:03.233Z**

Reverted the form-type filter changes. All tracked files now match `HEAD`; `NOTES.md` and `foo.json` remain untracked and untouched.
