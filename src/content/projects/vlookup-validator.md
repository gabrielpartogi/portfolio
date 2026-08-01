---
title: "Excel VLOOKUP Validator"
summary: "Browser-based tool that performs VLOOKUP-style matching between two Excel files, highlighting matches, mismatches, and missing entries."
date: "2024-12"
tags: ["React", "TypeScript", "Vite", "SheetJS"]
repo: "https://github.com/gabrielpartogi/excel-vlookup-validator"
status: "live"
highlights:
  problem: "Finance team spent hours manually cross-referencing Excel files to validate data. VLOOKUP in Excel was slow on large files and required exact column knowledge."
  aiRole: "AI helped with SheetJS parsing logic, React component structure, and export utilities. UX flow design, column matching logic, and validation rules were mine."
  outcome: "Reduced validation time from 30+ minutes to under 60 seconds for files with 10k+ rows. No Excel knowledge required to use."
---

## Overview

A client-side web application that lets users drag-and-drop two Excel files, select matching columns, and instantly see which rows match, which differ, and which are missing from either file.

## Key Features

- **Drag-and-drop upload** — supports .xlsx and .xls files
- **Smart column matching** — suggests likely match columns based on header names
- **Visual results** — color-coded table showing matches (green), mismatches (yellow), and missing (red)
- **Export** — download results as a new Excel file with status annotations
- **Client-side only** — no data leaves the browser (important for sensitive financial data)

## Technical Highlights

- Web Worker for parsing large files without blocking the UI
- Custom merge/diff algorithm for comparing rows across different column structures
- Responsive design that works on any screen size

## What I Designed vs What AI Helped With

| My Work | AI-Assisted |
|---------|-------------|
| UX flow and interaction design | SheetJS file parsing boilerplate |
| Column matching algorithm | React component scaffolding |
| Merge/diff logic for row comparison | CSS/Tailwind styling |
| Decision to use Web Workers for perf | Export utility structure |
| Privacy-first architecture (client-side only) | TypeScript type definitions |
