# OpenAPI for Bun API in index.ts

[Reviewer index](../PROMPT-LOG.md) · Session `ses_d9f9b1428ffeJ7m7Ojd20j35HZ`

Opened 2026-12-10T14:39:16.484Z · Last updated 2026-12-10T14:39:45.509Z

## Prompt 1 · 2026-12-10T14:39:16.508Z


```
Add openapi to our bun api

@backend/src/index.ts 

https://elysiajs.com/patterns/openapi.html
```


**`skill` · 2026-12-10T14:39:21.161Z · completed, 8 ms**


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

**`read` · 2026-12-10T14:39:21.163Z · completed, 16 ms**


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

**`glob` · 2026-12-10T14:39:21.164Z · completed, 24 ms**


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

**`webfetch` · 2026-12-10T14:39:21.167Z · completed, 216 ms**


```
{
  "url": "https://elysiajs.com/patterns/openapi.html",
  "timeout": 12
}
```


<details><summary>Recorded result</summary>

````
[Skip to content](#VPContent)

[![](/assets/elysia.svg)ElysiaJS](/)

Search

Main Navigation [Docs](/table-of-content.html)[Blog](/blog.html)[Illust](/illust.html)

[](https://github.com/elysiajs/elysia)[](https://twitter.com/elysiajs)[](https://discord.gg/eaFJ2KDJck)

Appearance

[](https://github.com/elysiajs/elysia)[](https://twitter.com/elysiajs)[](https://discord.gg/eaFJ2KDJck)

Menu

Return to top

Sidebar Navigation

Ask Elysia AI

[](/tutorial/)

Interactive Tutorial

## Getting Started

[](/at-glance.html)

At Glance

[](/quick-start.html)

Quick Start

[](/table-of-content.html)

Table of Content

[](/key-concept.html)

Key Concept

## Essential

[](/essential/route.html)

Route

[](/essential/handler.html)

Handler

[](/essential/plugin.html)

Plugin

[](/essential/life-cycle.html)

Life Cycle

[](/essential/validation.html)

Validation

[](/essential/best-practice.html)

Best Practice

## Patterns

[](/patterns/configuration.html)

Configuration

[](/patterns/cookie.html)

Cookie

[](/patterns/deploy.html)

Deploy to Production

[](/patterns/error-handling.html)

Error Handling

[](/patterns/extends-context.html)

Extends Context

[](/patterns/fullstack-dev-server.html)

Fullstack Dev Server

[](/patterns/macro.html)

Macro

[](/patterns/mount.html)

Mount

[](/patterns/openapi.html)

OpenAPI

[](/patterns/opentelemetry.html)

OpenTelemetry

[](/patterns/trace.html)

Trace

[](/patterns/typebox.html)

TypeBox (Elysia.t)

[](/patterns/typescript.html)

TypeScript

[](/patterns/unit-test.html)

Unit Test

[](/patterns/websocket.html)

Web Socket

## Eden

[](/eden/overview.html)

Overview

[](/eden/installation.html)

Installation

### Eden Treaty

[](/eden/treaty/overview.html)

Overview

[](/eden/treaty/parameters.html)

Parameters

[](/eden/treaty/response.html)

Response

[](/eden/treaty/websocket.html)

Web Socket

[](/eden/treaty/config.html)

Config

[](/eden/treaty/unit-test.html)

Unit Test

[](/eden/treaty/legacy.html)

Legacy (Treaty 1)

[](/eden/fetch.html)

Eden Fetch

## Plugins

[](/plugins/overview.html)

Overview

[](/plugins/bearer.html)

Bearer

[](/plugins/cors.html)

CORS

[](/plugins/cron.html)

Cron

[](/plugins/graphql-apollo.html)

GraphQL Apollo

[](/plugins/graphql-yoga.html)

GraphQL Yoga

[](/plugins/html.html)

HTML

[](/plugins/jwt.html)

JWT

[](/plugins/openapi.html)
[… excerpt shortened …]
ation (JWT) to protect your endpoints:

typescript

```
new Elysia().use(
    openapi({
        documentation: {
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT'
                    }
                }
            }
        }
    })
)

export const addressController = new Elysia({
    prefix: '/address',
    detail: {
        tags: ['Address'],
        security: [
            {
                bearerAuth: []
            }
        ]
    }
})
```

This will ensure that all endpoints under the `/address` prefix require a valid JWT token for access.

[ Edit this page on GitHub](https://github.com/elysiajs/documentation/edit/main/docs/patterns/openapi.md)

Last updated:

Pager

[Previous pageMount](/patterns/mount.html)

[Next pageOpenTelemetry](/patterns/opentelemetry.html)
````

</details>

**`read` · 2026-12-10T14:39:21.175Z · completed, 5 ms**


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

**`read` · 2026-12-10T14:39:26.300Z · completed, 24 ms**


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

**`read` · 2026-12-10T14:39:26.303Z · completed, 17 ms**


```
{
  "path": "backend/src/index.ts"
}
```


<details><summary>Recorded result</summary>

```
Read file backend/src/index.ts, lines 1-10
1: import { Elysia } from "elysia";
2: import { filings } from "./routes/filings";
3: 
4: const app = new Elysia()
5:   .use(filings)
6:   .listen(3000);
7: 
8: console.log(
9:   `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
10: );
```

</details>

**`read` · 2026-12-10T14:39:26.308Z · completed, 14 ms**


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

**`shell` · 2026-12-10T14:39:26.313Z · completed, exit 0, 545 ms**


```
bun info @elysia/openapi peerDependencies
```


<details><summary>Recorded result</summary>

```
{
  "elysia": ">= 1.4.0",
  "typescript": ">= 5.0.0",
  "@sinclair/typebox": ">= 0.34.0 < 1"
}

```

</details>

**`shell` · 2026-12-10T14:39:29.738Z · completed, exit 0, 780 ms**


```
{
  "command": "bun add @elysia/openapi",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
bun add v1.4.5 (a7733435c)
Resolving dependencies
Resolved, downloaded and extracted [4]
Saved lockfile

installed @elysia/openapi@1.4.17

1 package installed [740.00ms]

```

</details>

**`patch` · 2026-12-10T14:39:33.896Z · completed, 15 ms**


```
*** Begin Patch
*** Update File: backend/src/index.ts
@@
+import { openapi } from "@elysia/openapi";
 import { Elysia } from "elysia";
@@
 const app = new Elysia()
+  .use(openapi())
   .use(filings)
*** End Patch

```


<details><summary>Recorded result</summary>

```
Success. Updated the following files:
M backend/src/index.ts
```

</details>

**`shell` · 2026-12-10T14:39:41.406Z · completed, exit 0, 143 ms**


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

**`shell` · 2026-12-10T14:39:41.414Z · completed, exit 0, 97 ms**


```
{
  "command": "bun -e 'Bun.serve = new Proxy(Bun.serve, { apply(target, ctx, [options]) { return Reflect.apply(target, ctx, [{...options, hostname: \"127.0.0.1\", port: 0}]); } }); let base; const serve = Bun.serve; Bun.serve = options => { const server = serve(options); base = server.url; return server; }; await import(\"./src/index.ts\"); const ui = await fetch(new URL(\"/openapi\", base)); const spec = await fetch(new URL(\"/openapi/json\", base)); const doc = await spec.json(); console.log(ui.status, spec.status, Object.keys(doc.paths)); process.exit(ui.ok && (await ui.text()).toLowerCase().includes(\"scalar\") && spec.ok && doc.paths[\"/companies/{ticker}/filings\"]?.get ? 0 : 1)'",
  "workdir": "backend"
}
```


<details><summary>Recorded result</summary>

```
🦊 Elysia is running at 127.0.0.1:54601
200 200 [ "/companies/{ticker}/filings" ]

```

</details>

**Assistant · 2026-12-10T14:39:41.563Z**

Added OpenAPI to the Bun API using Elysia’s official plugin.

- [Interactive API docs](http://localhost:3000/openapi)
- [OpenAPI JSON](http://localhost:3000/openapi/json)

Verified that both endpoints return HTTP 200, the spec includes `GET /companies/{ticker}/filings`, and the backend type-check passes.
