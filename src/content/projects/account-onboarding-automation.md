---
title: "Account Onboarding Automation Suite"
summary: "Multi-bot system automating account renewal tracking — event-driven Slack notifications, BigQuery status polling, deadline reminders, and an interactive approval workflow."
date: "2024-08"
tags: ["Google Apps Script", "Slack API", "BigQuery", "Google Sheets"]
diagram: "diagrams/account-onboarding-arch.svg"
status: "live"
highlights:
  problem: "The compliance team tracked account renewals manually — checking a spreadsheet every morning, sending reminders one by one, and letting at-risk accounts slip through. The cost was clear: missed deadlines meant regulatory risk. I chose this because the problem was growing with scale (more accounts = more manual checking) and the solution was deterministic."
  aiRole: "AI accelerated implementation of Slack Block Kit payloads, BigQuery client patterns, and Apps Script trigger boilerplate. All architecture decisions, integration logic, error handling strategy, and data flow design were mine."
  outcome: "Reduced daily manual tracking from ~45 minutes to zero. Automated deadline reminders catch at-risk accounts 7 days in advance. Interactive approval bot eliminated back-and-forth messages for extension requests."
---

## System Overview

A suite of interconnected Google Apps Script services that automate end-to-end account renewal workflows. Each component operates independently with event-driven triggers, making the system resilient and easy to maintain.

The system handles **500+ active accounts** across multiple teams, with real-time status syncing, proactive deadline alerts, and a self-service extension request flow.

## Architecture

The system consists of 5 independent components that communicate through Google Sheets as the central data store:

1. **Slack Status Updater** — real-time sheet edit → Slack notification
2. **BigQuery Status Poller** — scheduled sync of external system statuses
3. **Deadline Reminder** — proactive T-3, T-1, T+0 alerts
4. **Extension Bot** — interactive slash command → modal → approval → sheet update
5. **Counter & Timestamp Trackers** — automated audit trail for status changes

## Key Design Decisions

### Event-Driven Architecture
Each component is triggered independently — either by sheet edits (`onEdit`) or time-based triggers. This means:
- A failure in one component doesn't cascade
- Components can be updated/deployed independently
- New components can be added without touching existing ones

### Protected Status Logic
The BigQuery poller uses a "protected statuses" pattern — certain manual overrides should never be overwritten by automated polling:

```javascript
const PROTECTED_STATUSES = new Set([
  'Approved',
  'Churned',
  'Suspended',
  'Manual Review Queue',
  'Pending Verification'
]);

// Skip rows with protected statuses — human decisions take priority
if (PROTECTED_STATUSES.has(currentStatus)) continue;
```

This was a critical design decision: automated systems should enhance human judgment, not override it.

### Batch Processing with Targeted Writes
The BigQuery poller reads all data in one API call, processes in memory, then writes back only to specific columns — never touching columns owned by other components:

```javascript
// Read full data range in 1 API call (performance)
const sheetData = sheet.getRange(2, startCol, numRows, numCols).getValues();

// Process updates in memory...

// Write back ONLY to target columns (safe for formulas in other columns)
sheet.getRange(2, SUBMISSION_COLUMN, numRows, 1).setValues(submissionValues);
sheet.getRange(2, UPDATED_AT_COLUMN, numRows, 1).setValues(updatedAtValues);
sheet.getRange(2, STATUS_COLUMN, numRows, 1).setValues(statusValues);
```

### BigQuery Pagination & Batching
With 500+ business IDs, a single query can timeout. The poller batches IDs and handles pagination:

```javascript
function queryBigQuery(businessIds) {
  const BATCH_SIZE = 2000;
  const allResults = [];

  for (let i = 0; i < businessIds.length; i += BATCH_SIZE) {
    const batch = businessIds.slice(i, i + BATCH_SIZE);
    
    // Deduplication handled in SQL with QUALIFY
    const query = `
      SELECT business_id, status, submission_date, updated_at
      FROM \`project.dataset.table\`
      WHERE business_id IN UNNEST([${formattedList}])
      QUALIFY ROW_NUMBER() OVER (
        PARTITION BY business_id ORDER BY updated_at DESC
      ) = 1
    `;
    
    // Handle pagination for large result sets
    let pageToken = queryResults.pageToken;
    while (pageToken) {
      const nextPage = BigQuery.Jobs.getQueryResults(PROJECT_ID, jobId, { pageToken });
      parseRows(nextPage.rows, schema.fields);
      pageToken = nextPage.pageToken;
    }
  }
  return allResults;
}
```

### Intelligent Deadline Reminders
The reminder system uses a tiered urgency model — different actions at different time horizons:

```javascript
// T-3: Early heads-up via DM (📅 friendly reminder)
// T-1: Urgent DM (⚠️ due tomorrow)  
// T+0: Channel escalation (🚨 immediate action required)

const daysUntilDeadline = Math.round(diffMs / (1000 * 60 * 60 * 24));

if (daysUntilDeadline === 3 || daysUntilDeadline === 1) {
  // DM the account manager and CS individually
  sendReminderDM(accountManagerSlackId, reminderMessage);
  sendReminderDM(csSlackId, reminderMessage);
}

if (daysUntilDeadline === 0) {
  // Escalate to team channel — tag both people publicly
  postToChannel(ESCALATION_CHANNEL, escalationMessage);
}
```

### Interactive Approval Workflow
The extension bot implements a full slash command → modal → approval flow using Slack's Block Kit:

```javascript
// Slash command opens a modal for data entry
function handleSlashCommand(payload) {
  const formModal = {
    type: 'modal',
    callback_id: 'extension_request_form',
    title: { type: 'plain_text', text: 'Extension Request' },
    blocks: [
      // Business ID, Merchant Name, Deadline Date, Reason
    ]
  };
  
  // Open modal via Slack API
  SlackAPI.views.open({ trigger_id: payload.trigger_id, view: formModal });
}

// On submit → validate → store → send to approvers → await response
// On approve → update sheet → notify submitter → log audit trail
```

### Async Processing Pattern
Slack requires a response within 3 seconds, but form processing + sheet validation takes longer. Solved with a deferred trigger pattern:

```javascript
function scheduleFormProcessing(payload) {
  // Store payload temporarily
  const tempId = Utilities.getUuid();
  Properties.setProperty(`temp_${tempId}`, JSON.stringify(payload));
  
  // Schedule processing 1 second later (outside Slack's timeout)
  ScriptApp.newTrigger('processStoredForm')
    .timeBased()
    .after(1000)
    .create();
}
```

## Guard Clauses & Error Handling

Every component starts with validation that fails fast and logs clearly:

```javascript
function checkStatusChange(e) {
  // Guard: stops script if run manually from editor
  if (!e || !e.range) {
    Logger.log("⚠️ This script runs via trigger. Test by editing the sheet.");
    return;
  }

  // Guard: wrong sheet
  if (sheet.getName() !== TARGET_SHEET) return;
  
  // Guard: wrong column
  if (range.getColumn() !== TARGET_COLUMN) return;
  
  // Guard: value doesn't match trigger condition
  if (newValue !== TRIGGER_VALUE) return;
  
  // All guards passed — execute main logic
  // ...
}
```

## Audit Trail

Every approval action is logged to a dedicated sheet with timestamp, actor, action, and full context — enabling compliance review and debugging:

```javascript
function logToSheet(action, user, details, requestData) {
  logSheet.appendRow([
    new Date(),           // When
    action,               // SUBMITTED | APPROVED | REJECTED
    user,                 // Who
    details,              // What happened
    requestData.businessId,
    requestData.merchantName,
    requestData.currentValue,
    requestData.formattedDate
  ]);
}
```

## What I Designed vs What AI Helped With

| My Work | AI-Assisted |
|---------|-------------|
| Multi-component event-driven architecture | Slack Block Kit JSON structure |
| Protected status logic (human > automation) | BigQuery client boilerplate |
| Batch processing + targeted column writes | Date formatting utilities |
| Tiered deadline reminder strategy (T-3, T-1, T+0) | Apps Script trigger setup patterns |
| Async processing pattern for Slack timeouts | Initial function scaffolding |
| Approval workflow state management | Slack API request/response patterns |
| Guard clause strategy and error boundaries | String interpolation for messages |
| Audit logging design | — |

## Impact

- **~45 min/day saved** on manual status checking (per team member)
- **Zero missed deadlines** since deployment — reminders catch everything at T-3
- **Extension requests** resolved in minutes instead of hours of back-and-forth
- **Full audit trail** for compliance — every action logged with actor and timestamp
- **5 independent services** that can be maintained and deployed separately


## Bulk KYC Document Submission — Enterprise Master Accounts

### The Problem

Enterprise merchants with 50-100+ managed sub accounts needed identical compliance documents and stakeholder details submitted individually for each account during renewal. No bulk submission feature existed in the platform. A single merchant could generate 16+ hours of repetitive manual work for the ops team: opening each account, uploading 5 documents one by one, filling in stakeholder info with ID numbers and dates of birth, saving, and moving to the next.

### What I Did

- Reverse-engineered the internal admin API (undocumented) by analyzing browser network traffic
- Mapped 5 required document types and their upload parameters through manual testing — each type uses a different upload key that had to be discovered through the Network tab
- Built a reusable automation script: uploads files and submits KYC data per account in sequence, preserving branch-specific fields (business name, address, email) while duplicating shared corporate documents and stakeholder info from the master
- Validated incrementally: dry run on 3 accounts → live test on 1 account → visual verification → full batch
- Debugged payload issues iteratively — the API rejects undocumented fields silently or with cryptic errors, requiring trial and error to match the exact expected shape

### Result

- 95 accounts submitted in ~20 minutes vs. ~16 hours manual
- Zero data entry errors — no mistyped ID numbers or incorrect dates of birth across 95 accounts
- Script templated for reuse on future enterprise merchants

### Reusability

Built as a configurable template, not a one-off. Any enterprise master account with the same pattern (shared docs and stakeholders across managed subs) can be processed by adjusting the config: different stakeholder details, different document sets, different sub account lists. Already being used as the standard approach when other merchants with similar structures come up for renewal.

### Next Step

Proposed a platform feature for KYC document inheritance — master account docs auto-propagating to managed sub accounts during renewal — eliminating this class of manual work entirely for any enterprise merchant. The automation script proves the pattern exists at scale and quantifies the cost of not having it built into the platform natively.

### AI's Role

AI helped build the script and debug API payload structure issues (field validation, required vs rejected fields). API discovery, document-type mapping, deciding what to preserve vs overwrite per sub account, and the incremental testing strategy were my investigation.
