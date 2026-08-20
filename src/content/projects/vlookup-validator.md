---
title: "Transaction Reconciliation Tool"
summary: "Browser-based multi-report reconciliation app that matches bank mutations (EBC) against Settlement, CYBS, and payment gateway data sources — with persistent state, batch uploads, and live BigQuery lookups."
date: "2025-08"
tags: ["React", "TypeScript", "Vite", "SheetJS", "IndexedDB", "BigQuery"]
repo: "https://github.com/gabrielpartogi/excel-vlookup-validator"
status: "live"
highlights:
  problem: "The finance team's daily reconciliation was a manual, error-prone process that nobody had prioritized for automation. They spent hours cross-referencing bank mutations against 3 separate data sources, manually matching IDs, and losing progress when the browser closed. I saw the opportunity because this was deterministic work — the tool paid for its build time within the first week."
  aiRole: "AI helped with SheetJS parsing boilerplate, React component scaffolding, and export utility structure. Reconciliation architecture, multi-report merge logic, IndexedDB persistence design, BigQuery integration, and the upload queue system were mine."
  outcome: "Reconciliation reduced from hours to minutes. Data persists across sessions (IndexedDB). Supports batch daily file uploads with automatic append. Live BigQuery lookup eliminates manual CSV exports entirely."
---

## Overview

A client-side web application for transaction reconciliation. Upload daily bank mutation files (EBC), then compare against Settlement reports, CYBS exports, and payment gateway transaction data. Each EBC row shows Found/Not Found status per report. All parsing runs locally — no data leaves the browser.

Evolved from a simple two-file VLOOKUP tool into a full multi-source reconciliation system with persistent state and live database lookups.

## Key Features

- **Multi-source comparison** — match EBC transactions against Settlement, CYBS Export, and Gateway Status independently
- **Persistent data (IndexedDB)** — all EBC data and comparison results survive page refreshes, tab closes, and browser restarts
- **Batch upload queue** — upload multiple daily bank mutation files at once; rows accumulate automatically if headers match, with visual progress tracking
- **Settlement file merging** — upload multiple settlement reports; Found rows persist across files (first match wins)
- **Live BigQuery lookup** — one-click check of payment IDs against the production transaction table via an Apps Script web app backend
- **Smart column auto-matching** — automatically picks the most likely ID columns based on header name patterns
- **Export options** — download results as .xlsx, .xls, or export only "missing" rows for further processing
- **Client-side only** — zero data transmitted over the network (except optional BQ lookup)

## Technical Highlights

### Upload Queue with Sequential Processing
Multiple daily bank mutation files can be dropped at once. A queue system processes them one-by-one, appending rows if headers match or replacing if they differ:

```typescript
// Queue processor — sequential to avoid race conditions
const pendingIdx = uploadQueue.findIndex(q => q.status === 'pending')
processOneFile(file).then(() => markDone()).finally(() => processNext())
```

### IndexedDB Persistence Layer
All state (EBC data + report results) auto-saves to IndexedDB on every change, with restore-on-mount:

```typescript
useEffect(() => {
  loadState().then(saved => { setMain(saved.main); setReports(saved.reports) })
}, [])

useEffect(() => {
  if (!restored) return
  saveState(main, reports).then(() => setSavedAt(new Date().toISOString()))
}, [main, reports])
```

### BigQuery Integration (Apps Script Backend)
A companion Apps Script web app receives payment IDs via POST, queries the production transaction table in batches (5000 IDs per query), and returns found/not-found results:

```sql
SELECT DISTINCT payment_id
FROM `project.dataset.transaction`
WHERE payment_id IN (...)
```

### Multi-Report Merge Logic
Settlement results merge across files (Found rows never downgrade). Gateway results merge incrementally (new uploads only update Not Found rows). CYBS is a single source-of-truth comparison.

## Architecture

```
┌─────────────────────────────────────┐
│  Browser (React + Vite)             │
│  ├─ SheetJS (file parsing)          │
│  ├─ IndexedDB (persistence)         │
│  └─ Web Worker (large file parsing) │
└──────────────┬──────────────────────┘
               │ Optional: POST payment IDs
               ▼
┌─────────────────────────────────────┐
│  Apps Script Web App (BQ Lookup)    │
│  └─ BigQuery API (batch queries)    │
└─────────────────────────────────────┘
```

## What I Designed vs What AI Helped With

| My Work | AI-Assisted |
|---------|-------------|
| Multi-report reconciliation architecture | SheetJS file parsing boilerplate |
| IndexedDB persistence design (auto-save/restore) | React component scaffolding |
| Upload queue with sequential processing | Tailwind/CSS styling |
| Settlement merge logic (Found never downgrades) | Export utility structure |
| BigQuery integration + Apps Script backend | TypeScript type definitions |
| Column auto-matching heuristics | — |
| Privacy-first design (all local except opt-in BQ) | — |
