---
title: "Channel Activation Bottleneck Analysis"
summary: "Data-driven product discovery across 12 payment channels and 10,000+ merchants — identifying why submissions fail, which channels have the worst first-time approval rates, and proposing validation tooling that prevents rejections before they happen."
date: "2026-08"
tags: ["BigQuery", "SQL", "Data Analysis", "Product Discovery", "Retool"]
status: "live"
highlights:
  problem: "Merchant activation across payment channels was a black box. The ops team processed hundreds of merchants monthly but had no visibility into why most submissions were rejected by partners, where merchants got stuck, or whether resubmitting was worth the effort. I chose to investigate because the team's resubmission workload was growing with no way to prioritize."
  aiRole: "AI helped with BigQuery query syntax (CTEs, window functions) and initial data exploration patterns. Problem framing, metric design, prioritization logic, channel-by-channel analysis, and the product proposals were mine."
  outcome: "First-ever quantified view of activation performance across all channels. Identified that preventable errors cause 63% of rejections on a high-volume channel. Designed validation tools deployed via Retool. Presented evidence-backed proposals to product team for native platform improvements."
---

## Why I Chose This

Nobody asked me to do this analysis. I noticed increasing frustration from the merchant ops team — more time spent on resubmissions, more Slack threads about stuck merchants, but no systemic understanding of why. I decided to quantify whether the problem was real or perceived, and if real, where to focus.

## Overview

A payments company connects merchants to 12+ payment channels (e-wallets, cards, bank transfers) across 6 countries in Southeast Asia. Each channel requires partner approval — the merchant ops team submits applications, partners review them, and most come back rejected at least once.

I analyzed 6 months of lifecycle data across 10,000+ merchant activations to answer:
- How long does activation actually take per channel?
- What percentage pass on the first attempt?
- Why do partners reject submissions?
- Does persistence (resubmitting) actually help, or does it waste time?

## Key Findings

### Activation Speed

Partner queue time accounts for 85%+ of total activation time for every channel. The bottleneck is external, not internal.

| Channel Type | Avg Days | Median | P90 | At Partner |
|-------------|----------|--------|-----|-----------|
| Fastest (QR payments) | 2.3d | 1d | 5d | 2.3d |
| E-wallet (mid-tier) | 7-19d | 5-14d | 13-41d | 5-17d |
| Bank direct (slowest) | 39d | 32d | 81d | 33d |

### First-Time Approval Rates

This was the most revealing finding:

| Channel | Volume | 1st Time Approval | Need Patching |
|---------|--------|-------------------|---------------|
| QR Payments | 3,793 | 92% | 8% |
| E-wallet A | 582 | 37% | 63% |
| E-wallet B | 574 | 3% | 97% |
| Cards (domestic) | 1,106 | 42% | 58% |
| Cards (international) | 540 | 13% | 87% |
| Bank Direct | 607 | 21% | 79% |

**Key insight:** The 3% first-time approval channel means 97% of submissions are rejected at least once. Every rejection adds 2-7 days to activation. This is the biggest ops burden by far.

### Does Persistence Pay Off?

Analyzed approval rates by number of resubmissions per channel:

- **Some channels:** Keep resubmitting — approval climbs from 61% → 78% → 91% after multiple rounds
- **Others:** If not approved by round 2, stop — more patches correlate with more rejections (the submission is fundamentally flawed)
- **One channel:** Almost never works regardless of attempts — re-evaluate submission criteria entirely

Published channel-specific guidance: "persist" vs "investigate" vs "stop" per channel.

### Root Cause: Preventable Errors

For the 37%-approval e-wallet channel, I identified that the #1 rejection reason was **fee rate mismatches** — a deterministic, preventable error. The ops team was submitting the wrong rate for the business category, and the partner rejected it every time. This is a validation problem, not a judgment problem.

## What I Built From This

### 1. Pre-Submission Validation Tool (Retool)

Designed and deployed a tool that catches the top rejection reasons before submission:
- Fee rate validation against business category rules
- Industry classification cross-check
- Required document completeness check
- Flags issues before the file reaches the partner

**Target:** Move the 37% first-time approval rate toward 60%+

### 2. Channel-Specific Ops Guidance

Documented per-channel recommendations:
- When to persist vs when to stop resubmitting
- Maximum useful rounds before escalation
- Which rejection reasons are fixable vs structural

### 3. Product Proposal

Presented evidence-backed proposal to the product team:
- "63% of rejections on this channel are preventable with pre-submission validation"
- "Native validation in the admin dashboard would scale this to all channels"
- Working Retool prototype as the functional spec

## Product Thinking Demonstrated

| PM Skill | How It Shows Up |
|----------|----------------|
| **Discovery** | Self-initiated. Saw frustration, decided to quantify it |
| **Data analysis** | 10K+ merchants, 12 channels, 6 months of lifecycle data |
| **Prioritization** | Ranked channels by (volume × rejection rate) to focus on highest-impact first |
| **Scoping** | Distinguished "things I can build now" (Retool validation) vs "things that need engineering" (platform changes) |
| **Stakeholder influence** | Presented to product team with data + working prototype |
| **Measurement mindset** | Established baseline metrics before deploying tools, so impact can be tracked |

## What I Designed vs What AI Helped With

| My Work | AI-Assisted |
|---------|-------------|
| Problem framing and metric design | BigQuery CTE syntax and window functions |
| Channel-by-channel analysis methodology | Initial data exploration queries |
| Prioritization framework (volume × rejection rate) | Query optimization suggestions |
| Product proposal and recommendations | — |
| Validation tool design and deployment | Retool component scaffolding |
| "Persist vs stop" guidance per channel | — |

## Impact

- **First-ever visibility** into channel activation performance across all channels and countries
- **Ops team guidance** — per-channel recommendations on when to persist vs escalate
- **Preventable rejections identified** — 63% of rejections on a key channel are now caught pre-submission
- **Product roadmap influenced** — evidence-backed proposal for native validation in the admin dashboard
- **Dashboard used as source of truth** for weekly pipeline reviews by ops leadership
