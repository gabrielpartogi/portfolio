---
title: "Budget Tracker"
summary: "Automated Google Sheets budget system with a companion web app for transaction entry and category management."
date: "2024-06"
tags: ["Google Apps Script", "Google Sheets", "HTML/CSS/JS", "Node.js"]
status: "live"
highlights:
  problem: "Manual budget tracking in spreadsheets was error-prone — formulas broke when rows were inserted, categories were inconsistent, and there was no easy way to enter transactions on mobile."
  aiRole: "AI helped with Sheet formula generation, seed script logic, and web app UI components. Budget categories, data flow design, and the formula architecture were mine."
  outcome: "Reliable automated budget sheet with a mobile-friendly web app for quick transaction entry. Zero broken formulas since deployment."
---

## Overview

A complete personal budget system combining the flexibility of Google Sheets with the convenience of a web app interface. Includes setup scripts for bootstrapping the sheet structure and seed scripts for initial data.

## Components

- **Setup script** — creates sheet structure, headers, and formulas programmatically
- **Web app** — simple form-based interface for adding transactions (works on mobile)
- **Category management** — script to update and sync categories across the system
- **Formula fixer** — repairs sheet formulas after structural changes

## Design Decisions

- Sheets as the database (familiar, accessible, free)
- Programmatic formula management (never manually edit formulas)
- Web app for data entry only (Sheets handles all calculations)
