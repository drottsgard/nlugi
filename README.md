# nlugi

Look up a company's SEC filings by ticker or compare filing summaries across companies.

## Run locally

Install [Bun](https://bun.sh/) and [Node.js](https://nodejs.org/) (22.12 or newer for Vite). From the repository root, run:

```sh
bun install
bun run dev
```

`bun run dev` starts both the Vite frontend and the Elysia API. Open <http://localhost:5173> (or the URL Vite prints) and try `AAPL` in the **Filings** view.
