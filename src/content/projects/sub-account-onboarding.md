---
title: "Sub-Account Onboarding Dashboard"
summary: "Real-time operational dashboard that queries BigQuery directly, surfaces onboarding bottlenecks across 6 countries, and provides escalation indicators — saving teams 3-5 hours daily in manual status checks."
date: "2025-08"
tags: ["Google Apps Script", "BigQuery", "HTML/CSS/JS", "SQL"]
diagram: "diagrams/onboarding-arch.svg"
status: "live"
highlights:
  problem: "Onboarding visibility was the #1 complaint from sales and ops leadership. Teams asked 'where is merchant X stuck?' multiple times daily via Slack, with no unified answer. 500+ active accounts, 5+ teams needing status, 3-5 hours/day wasted on manual pipeline checks. I chose this because it was the highest-impact thing I could build."
  aiRole: "AI helped with HTML/CSS layout, BigQuery query syntax, and Apps Script web app boilerplate. System design, data modeling, SQL optimization, escalation logic, and the multi-CTE query architecture were mine."
  outcome: "Single dashboard used daily by OIM, Sales, MO, Risk, and Compliance across 6 countries (ID, PH, MY, TH, SG, HK). Reduced pipeline status inquiries by ~90%, eliminated missed escalations, and provided first-ever visibility into channel activation and card feature states."
---

## Overview

A custom web application built on Google Apps Script that queries BigQuery directly on each page load (with 30-min caching), presenting real-time sub-account onboarding data through a filterable dashboard. Used by cross-functional teams to monitor KYC status, channel activation, card features, and escalation indicators.

The system handles **500+ active accounts** across multiple enterprise master accounts, with configurable lookback periods, client-side filtering, and one-click CSV export.

## Key Features

- **Direct BigQuery queries** — no intermediate sheet dependency; real-time data with intelligent caching
- **Multi-level filtering** — lookback period, master account, country, sales team, sales name, channel state, flag status, free-text search
- **Onboarding flags** — automated classification (Completed, In Progress, Extended Onboarding, High Friction, Bottleneck, Failed, Awaiting Resubmission, Never Submitted)
- **Escalation indicators** — SLA-based warnings (⚠️ approaching at 5+ days, 🔴 breached at 10+ days review pending)
- **Blocker detection** — human-readable reason why an account is stuck, derived from status + timestamp analysis
- **Channel activation visibility** — sourced from the internal channel onboarding table (QR, VA, ewallet, cards per business)
- **Card feature details** — flow type, 3DS policy, premium features (MIT, installments, void), brands, MCC
- **Ewallet credentials** — settlement days, auto-debit status, merchant IDs, tokenization per provider
- **Summary cards** — pipeline funnel metrics that recalculate on filter (pass rate, avg days, resubmissions, activation rate)
- **Flag grid** — clickable flag breakdown for quick drill-down
- **Detail modal** — full account view with cards, channels, ewallet config, escalation links
- **CSV export** — all visible data including card features and channel states
- **Access control** — domain-gated with email whitelist override

## Technical Highlights

### Multi-CTE BigQuery Architecture
The backend query joins 7+ data warehouse tables through a series of CTEs:
- `active_masters` — filters to actively onboarding master accounts (excludes exploratory single-sub merchants)
- `relationships` — master↔sub account linkage
- `kyc_status` — KYC request data with resubmission counts and fail reasons
- `channel_activations` — per-business channel activation (QR, VA, ewallet) with approval status
- `card_config` — card configuration JSON parsing (flow, 3DS, features, brands)
- `ewallet_credentials` — per-provider settlement config
- `sales_attribution` — sales team and owner from CRM snapshot

### Channel Migration Discovery
Explored 29 admin dashboard services and multiple data warehouse tables before identifying the correct source of truth for channel activation. Previous approaches using pre-computed dimension tables were unreliable for certain country data.

### Performance Optimizations
- 30-minute server-side cache (ScriptCache) to avoid redundant BQ calls
- Client-side filtering — all filter operations run in-browser on the full dataset
- Summary cards and flag grid recalculate from filtered rows (no round-trip)
- 60s BQ timeout, 120s frontend timeout for large lookback periods

### Responsive Compact UI
- 1600px container, 13px base font, sticky table headers
- 6-column summary grid, auto-fill flag grid (130px min)
- Name truncation (38 chars sub-account, 32 chars master)
- Full modal with scrollable detail sections

## Version History

| Version | Key Changes |
|---------|-------------|
| v2.10 | Avg resubmission cards, master BID in modal, compact UI overhaul |
| v2.9 | Active masters filter, ewallet credential mapping |
| v2.8 | Blocker column, SLA indicators, escalation links, awaiting resubmission flag |
| v2.7 | E-wallet settings exploration |
| v2.6 | Sales name, card features, channel data source migration |
| v2.5 | Card feature CTEs, premium vs standard classification |

## What I Designed vs What AI Helped With

| My Work | AI-Assisted |
|---------|-------------|
| Multi-CTE query architecture (7+ table joins) | HTML table rendering boilerplate |
| Channel data source investigation (29 services explored) | CSS grid/flex layout |
| Escalation indicator logic and SLA thresholds | Date formatting utilities |
| Protected status / flag classification rules | Apps Script web app scaffold |
| Card feature parsing and premium detection | Filter dropdown population |
| Active master exclusion logic | Client-side sort implementation |
| Data flow: BQ → cache → frontend → client filters | — |

## Impact

- **3-5 hours/day saved** across OIM, Sales, MO, Risk, Compliance teams
- **Zero management escalations** related to onboarding visibility since deployment
- **First-ever unified view** of KYC + channel + cards + ewallet status per account
- **Shared with VP and wider org** — used as source of truth for pipeline discussions
