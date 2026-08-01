---
title: "reKYC Automation Suite"
summary: "Multi-bot system that automates KYC renewal tracking, deadline reminders, and status updates across Slack, Sheets, and BigQuery."
date: "2024-08"
tags: ["Google Apps Script", "Slack API", "BigQuery", "Google Sheets"]
diagram: "diagrams/rekyc-arch.svg"
status: "live"
highlights:
  problem: "KYC renewal tracking was manual — team members had to check spreadsheets daily, send reminders individually, and manually update statuses from multiple data sources."
  aiRole: "AI helped generate boilerplate for Slack Block Kit payloads, BigQuery client setup, and Apps Script trigger configurations. Architecture decisions and integration logic were mine."
  outcome: "Reduced daily manual tracking time from ~45 minutes to zero. Automated deadline reminders catch at-risk accounts 7 days in advance."
---

## Overview

The reKYC Automation Suite is a collection of interconnected Google Apps Script services that automate the end-to-end KYC renewal workflow for the compliance team.

## Components

### Slack Updater
Monitors sheet edits in real-time and posts status updates to a dedicated Slack channel. Uses `onEdit` triggers to detect changes and formats messages with relevant context.

### BigQuery Status Poller
Scheduled job that queries BigQuery for the latest KYC processing statuses and syncs them back to the tracking sheet. Handles pagination, error retries, and stale data detection.

### Deadline Reminder Bot
Scans upcoming deadlines and sends targeted reminders to assignees via Slack DM. Escalates to team leads when deadlines are within 3 days.

### Extension Bot
Interactive Slack bot that lets team members request deadline extensions through a slash command. Validates requests, logs them to the sheet, and notifies approvers.

## Design Decisions

- **Event-driven architecture** — each component operates independently, triggered by either sheet edits or time-based triggers
- **Idempotent operations** — pollers can run multiple times safely without duplicating data
- **Graceful degradation** — if Slack is down, changes still persist in Sheets and retry on next trigger
- **Structured logging** — every action is logged with timestamps for audit trails

## What I Designed vs What AI Helped With

| My Work | AI-Assisted |
|---------|-------------|
| System architecture and component boundaries | Slack Block Kit JSON structure |
| BigQuery query design and optimization | Apps Script boilerplate patterns |
| Error handling strategy and retry logic | Date formatting utilities |
| Slack channel/user mapping design | Initial function scaffolding |
| Edge case identification (timezone issues, concurrent edits) | Documentation drafting |
