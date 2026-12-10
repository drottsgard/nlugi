# Rename source files to kebab-case

[Reviewer index](../PROMPT-LOG.md) · Session `ses_d9f8f195affeObpIdcDQKBYFoD`

Opened 2026-12-10T14:52:21.574Z · Last updated 2026-12-10T14:52:58.013Z

## Prompt 1 · 2026-12-10T14:52:21.585Z


```
Rename all src files to kebab-case
```


**`glob` · 2026-12-10T14:52:25.226Z · completed, 42 ms**


```
{
  "pattern": "**/src/**/*"
}
```


<details><summary>Recorded result</summary>

```
./backend/src/services/filings/private/mapFilings.ts
./backend/src/services/filings/getFilings.ts
./backend/src/routes/filings.ts
./backend/src/index.ts
./backend/src/pagination.ts
./backend/src/clients/sec-client.ts
./frontend/src/assets/react.svg
./frontend/src/assets/vite.svg
./frontend/src/assets/hero.png
./frontend/src/index.css
./frontend/src/App.css
./frontend/src/App.tsx
./frontend/src/main.tsx
./frontend/src/features/filings/services/filings.dto.ts
./frontend/src/features/filings/services/filings.domain.ts
./frontend/src/features/filings/services/filings.ts
./frontend/src/features/filings/components/FilingsApp.tsx
./frontend/src/features/filings/components/FilingsApp.module.css
./frontend/src/features/filings/queries/filings-query-keys.ts
./frontend/src/features/filings/queries/use-filings-queries.ts
```

</details>

**`glob` · 2026-12-10T14:52:25.232Z · completed, 35 ms**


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

**`shell` · 2026-12-10T14:52:25.238Z · completed, exit 0, 76 ms**


```
git status --short
```


<details><summary>Recorded result</summary>

```
?? NOTES.md
?? foo.json

```

</details>

**`skill` · 2026-12-10T14:52:25.247Z · completed, 19 ms**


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

**`shell` · 2026-12-10T14:52:30.010Z · completed, exit 0, 71 ms**


```
git grep -nE '(App|FilingsApp|getFilings|mapFilings)(\.|["\x27])'
```


<details><summary>Recorded result</summary>

```
backend/src/routes/filings.ts:3:import { getFilings } from "../services/filings/getFilings";
backend/src/services/filings/getFilings.ts:2:import { mapFilings, type Filing } from "./private/mapFilings";
frontend/src/App.tsx:2:import { FilingsApp } from "./features/filings/components/FilingsApp";
frontend/src/features/filings/components/FilingsApp.tsx:4:import styles from "./FilingsApp.module.css";
frontend/src/main.tsx:4:import App from "./App.tsx";

```

</details>

**`glob` · 2026-12-10T14:52:30.013Z · completed, 27 ms**


```
{
  "pattern": "**/package.json"
}
```


<details><summary>Recorded result</summary>

```
./package.json
./backend/package.json
./frontend/package.json
```

</details>

**`glob` · 2026-12-10T14:52:30.019Z · completed, 22 ms**


```
{
  "pattern": "*lock*"
}
```


<details><summary>Recorded result</summary>

```
./bun.lock
```

</details>

**`read` · 2026-12-10T14:52:33.678Z · completed, 23 ms**


```
{
  "path": "package.json"
}
```


<details><summary>Recorded result</summary>

```
Read file package.json, lines 1-8
1: {
2:   "name": "nlugi",
3:   "private": true,
4:   "workspaces": ["frontend", "backend"],
5:   "scripts": {
6:     "dev": "bun run --filter '*' dev"
7:   }
8: }
```

</details>

**`read` · 2026-12-10T14:52:33.684Z · completed, 18 ms**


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

**`read` · 2026-12-10T14:52:33.689Z · completed, 14 ms**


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

**`read` · 2026-12-10T14:52:33.696Z · completed, 7 ms**


```
{
  "path": "frontend/src/App.tsx"
}
```


<details><summary>Recorded result</summary>

```
Read file frontend/src/App.tsx, lines 1-18
1: import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
2: import { FilingsApp } from "./features/filings/components/FilingsApp";
3: 
4: const FIVE_MINUTES_MS = 30000;
5: 
6: const queryClient = new QueryClient({
7:   defaultOptions: { queries: { staleTime: FIVE_MINUTES_MS } },
8: });
9: 
10: function App() {
11:   return (
12:     <QueryClientProvider client={queryClient}>
13:       <FilingsApp />
14:     </QueryClientProvider>
15:   );
16: }
17: 
18: export default App;
```

</details>

**`shell` · 2026-12-10T14:52:36.649Z · completed, exit 0, 73 ms**


```
git mv -n frontend/src/App.tsx frontend/src/app.tsx
```


<details><summary>Recorded result</summary>

```
Checking rename of 'frontend/src/App.tsx' to 'frontend/src/app.tsx'
Renaming frontend/src/App.tsx to frontend/src/app.tsx

```

</details>

**`shell` · 2026-12-10T14:52:41.592Z · completed, exit 0, 121 ms**


```
set -e
git mv frontend/src/App.tsx frontend/src/app.tsx
git mv frontend/src/App.css frontend/src/app.css
git mv frontend/src/features/filings/components/{FilingsApp.tsx,filings-app.tsx}
git mv frontend/src/features/filings/components/{FilingsApp.module.css,filings-app.module.css}
git mv backend/src/services/filings/{getFilings.ts,get-filings.ts}
git mv backend/src/services/filings/private/{mapFilings.ts,map-filings.ts}
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**`patch` · 2026-12-10T14:52:48.938Z · completed, 18 ms**


```
*** Begin Patch
*** Update File: frontend/src/main.tsx
@@
-import App from "./App.tsx";
+import App from "./app.tsx";
*** Update File: frontend/src/app.tsx
@@
-import { FilingsApp } from "./features/filings/components/FilingsApp";
+import { FilingsApp } from "./features/filings/components/filings-app";
*** Update File: frontend/src/features/filings/components/filings-app.tsx
@@
-import styles from "./FilingsApp.module.css";
+import styles from "./filings-app.module.css";
*** Update File: backend/src/routes/filings.ts
@@
-import { getFilings } from "../services/filings/getFilings";
+import { getFilings } from "../services/filings/get-filings";
*** Update File: backend/src/services/filings/get-filings.ts
@@
-import { mapFilings, type Filing } from "./private/mapFilings";
+import { mapFilings, type Filing } from "./private/map-filings";
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M frontend/src/main.tsx
M frontend/src/app.tsx
M frontend/src/features/filings/components/filings-app.tsx
M backend/src/routes/filings.ts
M backend/src/services/filings/get-filings.ts
```

</details>

**`shell` · 2026-12-10T14:52:54.275Z · completed, exit 0, 318 ms**


```
{
  "command": "bun run build",
  "workdir": "frontend"
}
```


<details><summary>Recorded result</summary>

```
$ tsc -b && vite build
vite v8.4.2 building client environment for production...
transforming...
✓ 68 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/index-CDH8gnqb.css    2.29 kB │ gzip:  1.05 kB
dist/assets/index-sCjD5V7S.js   255.48 kB │ gzip: 79.23 kB

✓ built in 75ms

```

</details>

**`shell` · 2026-12-10T14:52:54.277Z · completed, exit 0, 142 ms**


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

**`shell` · 2026-12-10T14:52:54.281Z · completed, exit 0, 60 ms**


```
git ls-files '*/src/*' | awk -F/ '$NF !~ /^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+)+$/ {print; bad=1} END {exit bad}'
```


<details><summary>Recorded result</summary>

```
(no output, exit code 0)
```

</details>

**Assistant · 2026-12-10T14:52:54.607Z**

Renamed six files across `frontend/src` and `backend/src` to kebab-case and updated their imports. All tracked source filenames now follow the convention. The frontend production build and backend type check both passed.
