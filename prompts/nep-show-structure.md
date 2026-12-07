---
name: "nep-show-structure"
description: "Display NEP directory tree with file counts, basket breakdown, plugin count, execution order."
---

# Directory Structure Visualizer

Display an existing NEP's directory tree with detailed metrics and health status.

## Visualization Output

```bash
nep-example/
├── 📋 prerequisites.ini
│   ├── [NEP] nep-example v0.1.0
│   ├── [NetEye] >=4.44
│   ├── [NetEyeExtensionPacks] 1 dependency (nep-common)
│   └── [Director] 15 objects declared
│
├── 📚 baskets/ (3 files)
│   ├── import/
│   │   ├── nep-example-01-datalist.json (2 objects)
│   │   │   └── [NX] Database Hosts
│   │   │   └── [NX] Service Groups
│   │   ├── nep-example-02-command.json (3 objects)
│   │   │   └── nx-c-mysql-check
│   │   │   └── nx-c-web-check
│   │   │   └── nx-c-custom-check
│   │   └── nep-example-03-host.json (5 objects)
│   │       └── nx-ht-database-host (3 services)
│   │       └── nx-ht-web-host (2 services)
│   │       └── ... (3 more)
│   └── import_once/
│       └── (none - recommended to add)
│
├── 🔌 plugins/ (2 files)
│   ├── nep-example_check-mysql-query.sh
│   ├── nep-example_check-web-health.sh
│   └── Execution: OK (all exit codes valid)
│
├── ⚙️ setup_scripts/ (5 files)
│   ├── pre/ (3 files, execution order):
│   │   ├── 00_install-mysql-client.sh ✓
│   │   ├── 01_create-nep-user.sh ✓
│   │   └── 02_prepare-directories.sh ✓
│   ├── post/ (2 files):
│   │   ├── configure-services.sh ✓
│   │   └── register-checks.sh ✓
│   └── Status: All scripts sourcing setup library
│
├── 📂 custom_files/ (1 file)
│   └── system_root/
│       └── usr/local/bin/nep-example-utility (200 bytes)
│
├── 🎨 itoa/ (1 file)
│   └── example-dashboard-readme.md
│   └── Missing: example-dashboard.json (export from Grafana)
│
├── 📖 doc-images/ (empty)
│   └── Recommendation: Add screenshots for README
│
└── 📄 README.md ✓
    └── Sections: Overview, Installation, Configuration, Troubleshooting
```

## Health Metrics

| Component | Count | Status | Notes |
| ----------- | ------- | -------- | ------- |
| **Baskets** | 3 | ✓ PASS | 15 Director objects, all nx- prefixed |
| **Plugins** | 2 | ✓ PASS | Valid exit codes (0,1,2,3) |
| **Pre-scripts** | 3 | ✓ PASS | Numbered 00-02, no gaps |
| **Post-scripts** | 2 | ✓ PASS | No numbering required |
| **Custom files** | 1 | ✓ PASS | Proper directory structure |
| **ITOA Dashboards** | 0 | ⚠ WARN | Should add at least one |
| **Documentation** | 1 | ✓ PASS | README.md present |

## Missing Components

The following recommended components are **not** present:

- [ ] `baskets/import_once/` — For one-time import objects (optional but recommended)
- [ ] `itoa/` dashboard JSON files — Export from Grafana
- [ ] `doc-images/` screenshots — For README.md visual documentation
- [ ] `custom_files/neteye_shared_root/` — Shared NetEye configuration
- [ ] `custom_files/neteye_local_root/` — Local NetEye-specific files

**Recommendation**: Add dashboards and screenshots before releasing.

## Setup Script Execution Order

```text
Pre-Install (numbered, sequential):
  1. 00_install-mysql-client.sh ← Install dependencies
  2. 01_create-nep-user.sh ← Create service user
  3. 02_prepare-directories.sh ← Prepare config directories
  
Post-Install (after baskets import):
  1. configure-services.sh ← Configure imported objects
  2. register-checks.sh ← Register monitoring checks
```

**Status**: ✓ All scripts present and ordered correctly

## Object Summary

| Type | Count | Prefix | Examples |
| ------ | ------- | -------- | ---------- |
| DataList | 2 | `[NX]` | Database Hosts, Service Groups |
| Command | 3 | `nx-c-` | check-mysql-query, check-web-health |
| HostTemplate | 5 | `nx-ht-` | database-host, web-host, ... |
| ServiceTemplate | 2 | `nx-st-` | (inferred from baskets) |
| ServiceSet | 1 | `nx-ss-` | (inferred from baskets) |
| Import/Sync | 2 | `nx-is-` | (if present) |

## Get Started

Provide the NEP directory path, and I'll generate a detailed structure visualization with health metrics.

---
**Related skills:** [`/nep-validate`](../skills/nep-validate/SKILL.md), [`/nep-docs`](../skills/nep-docs/SKILL.md)
