# Architecture

```mermaid
flowchart LR
  A[CSV / Apple Health] --> B[Local ingest]
  B --> C[Validation]
  C --> D[Metric discovery]
  D --> E[Deterministic analytics]
  E --> F[Evidence ledger]
  F --> G[Agent mission]
  G --> H[Review packet]
  F --> I{Cloud synthesis opt-in}
  I -->|enabled| J[Anthropic API]
  J --> H
```

## Trust boundary

The browser performs parsing and deterministic calculations locally. The optional `/api/synthesize` endpoint is the only cloud-model boundary. The Anthropic key is read by the local Node process and is never embedded in frontend JavaScript.

## Agent tools

- Source inspector
- Metric discovery
- Data-quality profiler
- Trend/statistics engine
- Statistical review flagger
- Evidence ledger
- Review packet exporter
- Optional model synthesis
