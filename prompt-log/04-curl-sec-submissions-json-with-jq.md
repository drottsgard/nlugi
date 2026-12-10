# Curl SEC submissions JSON with jq

[Reviewer index](../PROMPT-LOG.md) · Session `ses_da3a4a040ffeRprTzYHZ1E7lW2`

Opened 2026-12-09T19:50:21.906Z · Last updated 2026-12-09T19:50:33.991Z

## Prompt 1 · 2026-12-09T19:50:29.164Z


```
how to curl https://data.sec.gov/submissions/CIK0000320193.json and get json so i can pipe to jq
```


**Assistant · 2026-12-09T19:50:29.174Z**

```sh
curl -fsSL --compressed \
  -A 'Your Name [email omitted]' \
  'https://data.sec.gov/submissions/CIK0000320193.json' | jq '.'
```

Replace the name and email with your own; the SEC asks automated clients to identify themselves. The endpoint already returns JSON. To print just the company name, use `jq -r '.name'`.
