# AI Health Vault

**Evidence-grounded health data investigation agent.**

AI Health Vault turns fragmented health exports into a traceable investigation: ingest real records, validate data quality, calculate deterministic statistics, surface review signals, connect findings to source rows, and optionally use Claude to synthesize the grounded evidence into a review-ready brief.

> **Important:** This project organizes and analyzes health information. It is not a diagnostic system and does not replace a qualified clinician.

## Quick start

```bash
npm install
npm run web
```

Open `http://localhost:4173`.

### Optional AI synthesis

Copy `.env.example` to `.env.local` and add your Anthropic key:

```text
ANTHROPIC_API_KEY=your_key_here
ANTHROPIC_MODEL=claude-sonnet-5
```

Then restart the web server. Cloud synthesis is opt-in from the console, and the API key remains server-side.

## What the agent does

```text
Real health data
      ↓
Ingest
      ↓
Validate
      ↓
Analyze
      ↓
Investigate review signals
      ↓
Ground findings in source rows
      ↓
Generate review packet
      ↓
Optional Claude synthesis
```

### Core capabilities

- Multi-file CSV ingestion
- Automatic date and numeric metric discovery
- Missing-value, duplicate, invalid-date, and collection-gap checks
- Real descriptive statistics from imported observations
- Baseline vs recent-period comparison
- Statistical review-signal detection
- Source-file and source-row provenance
- Evidence ledger
- Agent review queue
- Evidence JSON / CSV / HTML review-packet exports
- Natural-language evidence questions
- Optional server-side Anthropic synthesis
- Local-first processing by default

## Case study

Open the detailed product and architecture walkthrough:

**`web/case-study.html`**

It explains the problem, agent loop, evidence architecture, privacy boundary, safety model, and the eight investigation missions.

## Repository structure

```text
web/       Local agent console and case study
src/       Core preprocessing / agent infrastructure
prompts/   English-language workflow definitions
vault/     Knowledge and tracking templates
scripts/   Local runtime utilities
tests/     Smoke and validation tests
```

## Development notes

The deterministic evidence layer is intentionally kept separate from optional model synthesis. This means the system can still investigate and export grounded evidence without an API key.

Never commit real personal health exports, `.env.local`, or credentials.


## Existing implementation notes

**Evidence intelligence for fragmented health records — local by default, AI optional.**

AI Health Vault is a portfolio-grade agent system that turns real exported health data into a traceable review workflow. It is deliberately **evidence-first**: the browser parses records, validates them, computes statistics, flags data-quality and statistical review signals, and records source provenance before any optional language model is used.

> **Safety boundary:** This project organizes and analyzes recorded information. It is not a diagnostic device and does not prescribe treatment.

## Why this exists

Health data is often scattered across wearable exports, spreadsheets, reports, and notes. A generic chatbot can produce a fluent answer without making it clear which source values support that answer. AI Health Vault solves the workflow problem first.

```mermaid
flowchart LR
  A[Real records] --> B[Ingest]
  B --> C[Validate]
  C --> D[Analyze]
  D --> E[Evidence ledger]
  E --> F[Agent mission]
  F --> G[Review packet]
  E --> H{Optional AI}
  H --> G
```

## What the agent actually does

- Imports multiple CSV files in the browser.
- Discovers numeric health metrics automatically.
- Detects likely date/time fields.
- Profiles missing values, invalid dates, duplicates, and long gaps.
- Computes latest value, mean, range, standard deviation, and recent-vs-baseline change.
- Flags statistically unusual observations with a transparent local `|z| >= 2` rule.
- Keeps source filename and original row references for evidence inspection.
- Runs eight focused missions: briefing, trend investigation, quality audit, visit prep, wearable review, follow-up organization, metric comparison, and anomaly investigation.
- Answers local evidence-grounded questions.
- Exports evidence JSON, a CSV copy, and a human-readable HTML review packet.
- Persists the local session in browser storage.
- Optionally sends the grounded analysis to a configured Anthropic model for language synthesis.

## Real data vs demo data

**Imported mode:** charts and statistics are calculated from the user's imported records.

**Illustrative demo:** the bundled sample is synthetic and clearly labeled. It exists only to demonstrate the workflow. It must not be represented as a real health record.

## Run locally

Requirements: Node.js 20+.

```bash
npm install
npm run web
```

Open `http://localhost:4173`.

## Optional Anthropic synthesis

Copy `.env.example` to `.env.local` and set:

```text
ANTHROPIC_API_KEY=your_key_here
ANTHROPIC_MODEL=claude-sonnet-4-5
```

Restart `npm run web`, then explicitly enable **Allow model synthesis for this session**.

The API key is read only by the local Node server. It is not placed in frontend code.

## Apple Health preprocessing

The TypeScript package also includes an Apple Health XML/ZIP preprocessor:

```bash
npm run build
npx apple-health-preprocess --input /path/to/export.zip --output ./csv-output
```

## Case study

Open `web/case-studies.html` after starting the local server. It documents the product thesis, agent tools, architecture, evidence model, product scenarios, privacy boundary, and safety boundary.

## Project structure

```text
src/                     TypeScript runtime + Apple Health preprocessor
web/                     Agent console + product case study
prompts/                 English agent workflow prompts
.claude/skills/          Claude Code workflow definitions
vault/                   Local-first vault examples
scripts/                 Local web server
docs/                    Architecture + case study
```

## License

MIT
