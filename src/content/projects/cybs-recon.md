---
title: "CYBS Audit Reconciliation"
summary: "Python desktop app that automates CyberSource payment reconciliation by matching transaction records across multiple data sources."
date: "2024-04"
tags: ["Python", "Pandas", "Data Reconciliation"]
status: "internal"
highlights:
  problem: "Monthly payment reconciliation required manually comparing CyberSource reports against internal records — a tedious, error-prone process taking multiple days."
  aiRole: "AI helped with Pandas DataFrame operations and file I/O patterns. Reconciliation logic, matching rules, and exception handling were designed by me."
  outcome: "Reduced reconciliation time from 2-3 days to under 1 hour. Catches discrepancies that were previously missed in manual review."
---

## Overview

A Python application that ingests payment data from CyberSource audit reports and internal transaction logs, then performs automated matching to identify discrepancies, missing transactions, and amount mismatches.

## Key Features

- **Multi-source ingestion** — reads CyberSource CSVs and internal exports
- **Fuzzy matching** — handles minor discrepancies in reference numbers and amounts
- **Exception reporting** — generates clear reports of unmatched and mismatched transactions
- **One-click execution** — packaged as a .command file for non-technical users

## Design Decisions

- Desktop app (not web) because data is sensitive and shouldn't leave the machine
- Pandas for data manipulation (fast, reliable for tabular data)
- Clear exception categories so auditors know exactly what needs manual review
