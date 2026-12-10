# OpenCode prompt log: nlugi

Use this index to trace the technical assignment from the Bun workspace setup to the SEC filings API and comparison UI. Each session links the original requests and follow-up corrections to assistant replies, tool inputs, and recorded results. For the finished application, see the [README](README.md).

| Opened (UTC) | Session | Prompts | Tool calls |
|---|---|---:|---:|
| 2026-12-08 19:08 | [Bun workspaces for React and Elysia](prompt-log/01-bun-workspaces-for-react-and-elysia.md) | 2 | 20 |
| 2026-12-08 19:54 | [Company filings endpoint](prompt-log/02-company-filings-endpoint.md) | 2 | 10 |
| 2026-12-09 19:03 | [SEC company filings service and route](prompt-log/03-sec-company-filings-service-and-route.md) | 6 | 27 |
| 2026-12-09 19:50 | [Curl SEC submissions JSON with jq](prompt-log/04-curl-sec-submissions-json-with-jq.md) | 1 | 0 |
| 2026-12-09 20:14 | [TanStack Query provider in App.tsx](prompt-log/05-tanstack-query-provider-in-app-tsx.md) | 7 | 37 |
| 2026-12-09 20:57 | [Filings response envelope and 404 handling](prompt-log/06-filings-response-envelope-and-404-handling.md) | 1 | 13 |
| 2026-12-10 14:32 | [JSON:API pagination for filings](prompt-log/07-json-api-pagination-for-filings.md) | 3 | 27 |
| 2026-12-10 14:39 | [OpenAPI for Bun API in index.ts](prompt-log/08-openapi-for-bun-api-in-index-ts.md) | 1 | 13 |
| 2026-12-10 14:44 | [Case-insensitive ticker symbols in filings routes](prompt-log/09-case-insensitive-ticker-symbols-in-filings-routes.md) | 1 | 8 |
| 2026-12-10 14:52 | [Rename source files to kebab-case](prompt-log/10-rename-source-files-to-kebab-case.md) | 1 | 17 |
| 2026-12-10 14:55 | [Filings API response documentation](prompt-log/11-filings-api-response-documentation.md) | 1 | 11 |
| 2026-12-10 14:58 | [Filings pagination with useQuery](prompt-log/12-filings-pagination-with-usequery.md) | 3 | 16 |
| 2026-12-10 15:15 | [JSON:API sorting for filings route](prompt-log/13-json-api-sorting-for-filings-route.md) | 4 | 27 |
| 2026-12-10 19:31 | [SEC form type filters](prompt-log/14-sec-form-type-filters.md) | 4 | 29 |
| 2026-12-10 19:33 | [Wire form query parameter (delegated)](prompt-log/15-wire-form-query-parameter.md) | 1 | 6 |
| 2026-12-10 19:44 | [SEC filing document URLs](prompt-log/16-sec-filing-document-urls.md) | 2 | 14 |
| 2026-12-10 19:57 | [Filter filings by form type](prompt-log/17-filter-filings-by-form-type.md) | 5 | 38 |
| 2026-12-10 20:21 | [Companies summary endpoint](prompt-log/18-companies-summary-endpoint.md) | 22 | 108 |
| 2026-12-10 22:02 | [Mantine filings table refactor](prompt-log/19-mantine-filings-table-refactor.md) | 8 | 48 |
| 2026-12-10 22:51 | [Companies filings summary route](prompt-log/20-companies-filings-summary-route.md) | 5 | 33 |
| 2026-12-10 23:07 | [README application run instructions](prompt-log/21-readme-application-run-instructions.md) | 1 | 15 |

## Scope and reading notes

Source: OpenCode API `GET /api/session` filtered to the repository directory, then `GET /api/session/{sessionID}/message`, paginated oldest first. Includes archived and child sessions returned for that directory; excludes the session creating this log. Activity outside these sessions is not captured.

Times are UTC. Assistant times are message start times; tool times are execution start where available. Prompts are reproduced with their original wording apart from path and contact normalization. Child-session prompts are delegation instructions. Tool inputs are shown with recorded status, duration and shell exit code where available. Expand a result to inspect it; long outputs are excerpted, and skill, delegation, and Code Mode result bodies are omitted. Only public conversation and tool activity are included.
