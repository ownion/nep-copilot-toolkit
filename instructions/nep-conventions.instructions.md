---
description: "NEP module conventions for NetEye Extension Packs. Use when editing NEP directory structures, basket JSONs, prerequisites.ini, setup scripts, plugins, custom files, or ITOA dashboards."
applyTo: "nep-*/**"
---

# NEP Module Conventions

## Directory Structure

Every NEP module lives in a directory named `nep-<category>[-<subcategory>]` and may contain:

```
nep-<name>/
├── prerequisites.ini          # REQUIRED - dependencies and metadata
├── README.md                  # Documentation (follow doc-template/README.md)
├── baskets/
│   ├── import/                # Regular baskets (applied on every install/update)
│   ├── import_once/           # One-time imports (first install only)
│   └── import_dev/            # Development/testing baskets
├── plugins/                   # Monitoring check plugins
├── setup_scripts/
│   ├── pre/                   # Pre-install scripts (numbered for order)
│   └── post/                  # Post-install scripts
├── custom_files/
│   ├── system_root/           # Deploys to /
│   ├── neteye_shared_root/    # Deploys to /neteye/shared/
│   └── neteye_local_root/     # Deploys to /neteye/local/
├── itoa/                      # Grafana dashboards (each in its own subfolder)
│   └── <DashboardName>/
│       ├── <DashboardName>.json
│       └── README.md
└── doc-images/                # Documentation screenshots/diagrams
```

## Naming Conventions

### Module Names
- Format: `nep-<category>[-<vendor>][-<subcategory>]`
- Examples: `nep-common`, `nep-network-cisco-standard`, `nep-database-oracle`, `nep-notification-email`
- Always lowercase, hyphen-separated

### Director Object Prefix
- ALL Director objects MUST use the `nx-` prefix
- Commands: `nx-c-<name>` (e.g., `nx-c-mail-html-host-notification`)
- Service templates: `nx-st-<name>`
- Host templates: `nx-ht-<name>`
- Service sets: `nx-ss-<name>`
- User templates: `nx-ut-<name>`
- Notifications: `nx-n-<name>` or `nx-nt-<name>` (templates)
- Data lists: `[NX] <Name>`

### Basket File Names
- Format: `<nep-name>-<NN>-<type>.json`
- Numbering defines import order (01 through 06):
  - `01` = DataList
  - `02` = Command
  - `03` = Host (HostTemplate)
  - `04` = Service (ServiceTemplate)
  - `05` = ServiceSet
  - `06` = Automation (ImportSource, SyncRule)
- Example: `nep-network-base-01-datalist.json`

### Setup Script Names
- Pre-install scripts: numbered prefix for execution order (e.g., `00_prepare_directories.sh`, `01_install_dependencies.sh`)
- Post-install scripts: descriptive names without numbering (e.g., `restart_icinga_and_run_kickstart.sh`)

## prerequisites.ini Format

Required sections (all must be present, even if empty):

```ini
[NEP]
name = "nep-<name>"
version = "0.0.1"

[System]

[NetEye]
version = ">=4.44"
modules = "neteye"

[NetEyeExtensionPacks]
# Dependencies on other NEPs with version constraints
# nep-common = ">=0.5.6"
# nep-notification-base = ">=0.0.6"

[Director]
```

## Setup Script Standards

### Required Header
```bash
#!/usr/bin/env bash

NEP_STAGE_DIR=/usr/share/neteye/nep/
SETUP_LIBRARY=${NEP_STAGE_DIR}/setup/library
. ${SETUP_LIBRARY}/setup_scripts/get_arguments_from_command_line.sh
```

### Deployment-Aware Branching
Scripts MUST handle all deployment types:

```bash
if [[ $neteye_deployment == 'single_node' ]]; then
    # Single node logic
    exit 0
fi
if [[ $neteye_deployment == 'cluster' ]]; then
    if [[ $neteye_node_type == 'node' ]]; then
        # Cluster node logic
        exit 0
    fi
    if [[ $neteye_node_type == 'elastic_only' ]]; then
        # Elastic-only node logic
        exit 0
    fi
    if [[ $neteye_node_type == 'voting_only' ]]; then
        # Voting-only nodes may skip certain operations
        exit 0
    fi
fi
if [[ $neteye_deployment == 'satellite' ]]; then
    # Satellite logic
    exit 0
fi

echo '[!] Fatal: You should not see me!'
exit 255
```

### Available Environment Variables
- `$neteye_deployment` — "single_node", "cluster", "satellite"
- `$neteye_node_type` — "node", "elastic_only", "voting_only"
- `$neteye_zone` — Zone identifier (for satellites)
- `$neteye_tenant` — Tenant identifier

## Plugin Standards

### Exit Codes (Nagios-compatible)
- `0` = OK
- `1` = WARNING
- `2` = CRITICAL
- `3` = UNKNOWN

### Output Format
```
STATUS: message | perfdata
```
Example: `CRITICAL: CPU usage 95% | cpu=95%;;;0;100`

### Supported Languages
- Bash (`.sh`), Perl (`.pl`), Python (`.py`), compiled executables

## Basket JSON Object Types

Each basket file contains a top-level key matching the object type:

| Key | Basket Number | Purpose |
|-----|--------------|---------|
| `DataList` | 01 | Dropdown/selection lists |
| `Command` | 02 | Plugin commands with arguments |
| `HostTemplate` | 03 | Host object templates |
| `ServiceTemplate` | 04 | Service object templates |
| `ServiceSet` | 05 | Grouped service definitions |
| `ImportSource` / `SyncRule` | 06 | Automation rules |

## Custom Files Mapping

| Directory | Deploys To | Use Case |
|-----------|-----------|----------|
| `system_root/` | `/` | System-wide files (icons, web modules) |
| `neteye_shared_root/` | `/neteye/shared/` | Shared Icinga configs, scripts |
| `neteye_local_root/` | `/neteye/local/` | Node-local configs |

Common paths under `system_root/`:
- `usr/share/icingaweb2/public/img/nep/service/` — service icons (PNG)
- `usr/share/icingaweb2/public/img/nep/host/` — host icons (PNG)
- `usr/share/icingaweb2/modules/nep/` — PHP web modules

Common paths under `neteye_shared_root/`:
- `icinga2/conf/icinga2/conf.d/` — Icinga2 configuration files (`.conf`)
- `icinga2/conf/icinga2/scripts/` — Notification and helper scripts

## ITOA Dashboard Structure

- Each dashboard lives in its own subfolder under `itoa/`
- Folder contains the Grafana JSON export and a `README.md`
- Dashboard JSONs are exported from Grafana — never manually authored
- The README.md documents the dashboard's purpose, panels, and data sources

## Version Convention

- New NEPs start at `0.0.1`
- Format: `major.minor.patch` (semantic versioning)
- Current minimum NetEye version: `>=4.44`
