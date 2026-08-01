---
title: "Sub-Account Onboarding Tracker"
summary: "Web app + automation that tracks payment channel onboarding status from BigQuery and provides real-time visibility via a custom dashboard."
date: "2024-10"
tags: ["Google Apps Script", "BigQuery", "HTML/CSS/JS", "Slack API"]
diagram: "diagrams/onboarding-arch.svg"
status: "live"
highlights:
  problem: "Onboarding status for sub-accounts was scattered across multiple systems. PMs had no single view and relied on manual checks to know when channels went live."
  aiRole: "AI helped with HTML/CSS layout, BigQuery query syntax, and structuring the Apps Script web app. System design and data modeling were my decisions."
  outcome: "Single dashboard showing real-time onboarding status. Reduced status inquiry messages by ~70%."
---

## Overview

A custom web application built on Google Apps Script that polls BigQuery for payment channel onboarding data and presents it through an accessible dashboard. Includes Slack notifications for key status changes.

## Key Features

- **Real-time BigQuery polling** — scheduled sync pulls latest onboarding statuses
- **Web dashboard** — filterable, searchable view of all sub-accounts and their channel states
- **Slack alerts** — notifies relevant teams when channels go live or encounter issues
- **Looker Studio integration** — SQL views designed for direct Looker Studio consumption

## Technical Highlights

- Designed SQL views optimized for both the web app and Looker Studio dashboards
- Built idempotent poller that handles BigQuery pagination and rate limits
- Created responsive web UI using vanilla HTML/CSS/JS served through Apps Script `doGet()`

## What I Designed vs What AI Helped With

| My Work | AI-Assisted |
|---------|-------------|
| Data model and schema design | HTML table rendering code |
| BigQuery query optimization | CSS styling and responsiveness |
| Notification logic and channel routing | Boilerplate Apps Script web app setup |
| Looker Studio view design | Date/time formatting helpers |
