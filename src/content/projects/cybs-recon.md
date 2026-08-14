---
title: "CYBS Audit Reconciliation"
summary: "Streamlit web app that reconciles CyberSource payment transactions across three data sources — CYBS Report, Gateway Report, and Ledger — with visual match/mismatch reporting and one-click export."
date: "2025-06"
tags: ["Python", "Streamlit", "Pandas", "Data Reconciliation"]
status: "internal"
highlights:
  problem: "Monthly payment reconciliation required manually comparing CyberSource reports against gateway and ledger records — a tedious, error-prone process taking multiple days across three separate file sources."
  aiRole: "AI helped with Pandas DataFrame operations, Streamlit widget patterns, and file I/O boilerplate. Reconciliation logic, matching rules, status categorization, and UX flow were designed by me."
  outcome: "Reduced reconciliation time from 2-3 days to under 1 hour. Visual status indicators and per-file breakdowns make discrepancies immediately visible. Non-technical users run it with one click."
---

## Overview

A Streamlit web application that ingests three payment data sources (CYBS Report, Gateway Report, and Ledger/Settlement Report), lets users select the transaction ID column from each, then performs automated 3-way matching to identify which transactions exist in all files, which are missing from specific sources, and generates downloadable reports.

## Key Features

- **Three-file reconciliation** — upload CYBS, Gateway, and Ledger reports simultaneously
- **Flexible column selection** — pick the ID column from each file independently (handles different schemas)
- **Visual status breakdown** — ✅ Matched (All 3), ⚠️ Missing from specific source, with color-coded indicators
- **Summary metrics** — total unique IDs, match count, mismatch count, match rate percentage
- **Per-file presence breakdown** — shows how many IDs each source contributed
- **Filtered views** — tabs for All, Matched Only, and Mismatched Only
- **CSV export** — download full results or mismatched-only for follow-up
- **One-click execution** — packaged as a .command file for non-technical users

## Technical Highlights

- Streamlit's wide layout for side-by-side file previews
- Set-based matching (O(1) lookup per ID across all three sources)
- Handles both CSV and Excel inputs transparently
- Detailed status strings show exactly which files are missing for each transaction

## Design Decisions

- Streamlit (not raw Python script) for visual feedback and non-technical accessibility
- Desktop execution — data stays local, no server deployment needed
- Three-way matching (not pairwise) because auditors need to see the full picture at once
- Status categorization designed around auditor workflow: "what do I need to investigate?"
