# Changelog

## 4.1.0 — Productization pass

- Added 8 mission types and review-task generation.
- Added browser-session persistence as an explicit opt-in instead of default persistence.
- Added metric comparison, anomaly review queue, source inspection, and export packet workflow.
- Added local model-status endpoint and `.env.local` loading without exposing secrets to the browser.
- Added case-study alias page and aligned documentation with the implemented agent loop.


## 4.0.0 — Evidence Intelligence Agent

- Reframed the console around a real agent workflow rather than a prompt collection.
- Added eight mission types with distinct analysis behavior.
- Added local session persistence and source removal.
- Added data-quality profiling for dates, values, duplicates, and long gaps.
- Added deterministic statistics and transparent statistical review flags.
- Added metric comparison and evidence inspection.
- Added evidence JSON, CSV, and HTML review-packet exports.
- Added run history and a grounded local Q&A layer.
- Added explicit cloud-synthesis consent and server-side Anthropic adapter.
- Added a detailed product case-study page with architecture, tools, scenarios, and safety boundaries.
- Removed non-English user-facing workflow artifacts from the distribution.

**Repository:** All notable changes are derived from `git log` and linked when a GitHub `origin` is configured.

This project: **ai-health-vault**.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) for structure; the **History** section lists commits in reverse chronological order (newest first).

## [Unreleased]

— (no staged release; see History below for recent commits.)

## History (full git log)

- 2026-04-26 — chore: add root config files ([`9f91b98`](https://github.com/runesleo/ai-health-vault/commit/9f91b9850f67a6bc75c3b065ded9c84caf7000b0))
- 2026-04-26 — chore: add SECURITY.md and CODE_OF_CONDUCT.md ([`f0225a9`](https://github.com/runesleo/ai-health-vault/commit/f0225a9d5248129244698dfcaf16486060bc8055))
- 2026-04-25 — docs: add recommended health field standard (#3) ([`1abdcf8`](https://github.com/runesleo/ai-health-vault/commit/1abdcf8cf3cb44ed4d87878a808c36c3a06ba74e))
- 2026-03-25 — feat: add Claude Code skills for all 8 health prompts ([`11edbc3`](https://github.com/runesleo/ai-health-vault/commit/11edbc3f018e76c7a9fd82efcc545afd155c1a3e))
- 2026-03-25 — docs: bilingual README (EN + CN) (#1) ([`4f3dde4`](https://github.com/runesleo/ai-health-vault/commit/4f3dde4f7d58b5d1a2d48e05a913161ae6a1e350))
- 2026-03-25 — feat: AI Health Vault - 家庭健康管理 Starter Kit ([`0f1d301`](https://github.com/runesleo/ai-health-vault/commit/0f1d301b8c6b002ff6564a6c7a1e77ae07877a24))
