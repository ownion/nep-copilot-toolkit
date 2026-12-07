---
name: "nep-audit-all"
description: "Validate multiple NEPs; generate comparison table, highlight issues, create audit report."
---

# Bulk NEP Validation & Report

Validate multiple NEPs at once. Generate a comparison table, identify common issues, and create an audit report with governance metrics.

## Validation Scope

```text
Target: Multiple NEPs in directory
  ├── nep-database-mysql/
  ├── nep-network-dns/
  ├── nep-monitoring-custom/
  └── nep-notification-slack/
```

## Validation Report Output

### Executive Summary

```text
NEP Validation Report
Generated: 2024-12-07 14:35 UTC
Scope: 4 NEPs
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Overall Status: 3/4 PASS, 1/4 FAIL
  ✓ nep-database-mysql
  ✓ nep-network-dns
  ✓ nep-monitoring-custom
  ✗ nep-notification-slack (1 critical issue)
```

### Per-NEP Validation Matrix

| NEP | Structure | Prerequisites | Baskets | Objects | Scripts | Docs | Status |
| ----- | ----------- | --------------- | --------- | --------- | --------- | ------ | -------- |
| nep-database-mysql | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✅ PASS |
| nep-network-dns | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✅ PASS |
| nep-monitoring-custom | ✓ | ✓ | ✓ | ✓ | ⚠ | ⚠ | ✅ PASS |
| nep-notification-slack | ✓ | ✗ | ✓ | ✗ | ✓ | ✓ | ❌ FAIL |

### Issue Summary

```text
Critical Issues (must fix before release):
  ❌ nep-notification-slack: prerequisites.ini missing [Director] section
  ❌ nep-notification-slack: Object 'webhook-config' missing nx- prefix

Warnings (should address):
  ⚠ nep-monitoring-custom: Post-setup scripts not documented in README
  ⚠ nep-monitoring-custom: No ITOA dashboards present (optional but recommended)

Info (no action needed):
  ℹ All NEPs follow semantic versioning
  ℹ All baskets properly named with correct NN order
```

### Comparison Table

```text
Metrics Comparison
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Component          | mysql | dns | custom | slack | avg | recommended
─────────────────────────────────────────────────────────────────────
Basket files       | 3     | 2   | 4      | 2     | 2.75 | 2-4
Director objects   | 12    | 8   | 15     | 5     | 10   | 5-15
Pre-scripts        | 2     | 1   | 2      | 1     | 1.5  | 1-3
Post-scripts       | 2     | 1   | 2      | 1     | 1.5  | 1-2
Plugins            | 3     | 2   | 4      | 0     | 2.25 | 1-5
ITOA dashboards    | 1     | 0   | 0      | 1     | 0.5  | 1+ recommended
Custom files       | 1     | 0   | 2      | 1     | 1    | 0-2 optional
```

### Common Patterns & Anti-Patterns

**Good patterns:**
✓ All NEPs use semantic versioning correctly
✓ All baskets properly sequenced (01-06)
✓ Setup scripts deployment-aware

**Anti-patterns found:**
✗ 1 NEP missing `[Director]` section
✗ 1 NEP has object naming inconsistencies
⚠ 2 NEPs lack ITOA dashboards
⚠ 1 NEP under-documented

### Dependency Analysis

```text
Dependency Graph:
  nep-common
    ├── nep-database-mysql
    ├── nep-network-dns
    ├── nep-monitoring-custom
    └── nep-notification-slack

No circular dependencies detected ✓
No conflicting version requirements detected ✓
```

### Governance Metrics

| Metric | Target | Current | Status |
| -------- | -------- | --------- | -------- |
| **Convention Compliance** | 100% | 75% (3/4) | ⚠ Off-track |
| **Documentation Coverage** | 100% | 100% (4/4 have README) | ✓ On-track |
| **Test Coverage** | N/A | - | - |
| **Dependency Health** | 100% | 100% | ✓ On-track |
| **Naming Consistency** | 100% | 90% (1 object issue) | ⚠ Needs fixing |

## Detailed Issues

### Critical (Blocking Release)

```text
nep-notification-slack: Missing [Director] section
  File: prerequisites.ini
  Line: (missing)
  Issue: [Director] section not present
  Impact: Cannot declare Director objects
  Fix: Add [Director] section with object counts
```

```text
nep-notification-slack: Object naming inconsistency
  File: baskets/import/nep-notification-slack-02-command.json
  Object: "webhook-config" (should be "nx-c-webhook-config")
  Impact: Breaks object naming convention
  Fix: Rename to "nx-c-webhook-config" and update references
```

### Warnings (Non-blocking)

```text
nep-monitoring-custom: Setup scripts not in README
  File: README.md
  Missing: Section documenting pre/post setup steps
  Recommendation: Add "Setup & Installation" section
```

## Remediation Plan

| Issue | Priority | Owner | Due | Status |
| ------- | ---------- | ------- | ----- | -------- |
| Fix nep-notification-slack `[Director]` | P0 | - | ASAP | 🔴 |
| Fix object naming in slack | P0 | - | ASAP | 🔴 |
| Add setup docs to custom README | P2 | - | Next release | 🟡 |
| Add ITOA dashboards to custom | P3 | - | Next release | 🟡 |

## Export Options

```text
Generate report as:
  ☑ HTML (interactive dashboard)
  ☑ CSV (import to spreadsheet)
  ☑ JSON (programmatic access)
  ☑ Markdown (version control friendly)
```

## Get Started

Provide the directory containing multiple NEPs, or specify which NEPs to audit. I'll generate a comprehensive validation report.

---
**Related skills:** [`/nep-validate`](../skills/nep-validate/SKILL.md)
