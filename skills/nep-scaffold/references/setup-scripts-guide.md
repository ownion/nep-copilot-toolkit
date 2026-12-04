# Setup Scripts Guide

## Script Lifecycle

The NEP installer (`nep-setup`) executes scripts in a specific order:

```
1. Pre-install scripts    (setup_scripts/pre/)     — numbered, sequential
2. Basket imports         (baskets/import/)         — applied by Director
3. Post-install scripts   (setup_scripts/post/)     — after objects are imported
```

One-time baskets (`baskets/import_once/`) are only imported on first installation.

## Pre-Install Scripts

### Location
`setup_scripts/pre/`

### Naming and Ordering
Scripts are numbered with a two-digit prefix that determines execution order:

```
00_prepare_directories.sh
01_install_dependencies.sh
02_configure_database.sh
03_enable_modules.sh
04_define_constants.sh
05_add_vendor_lists.sh
```

### Common Pre-Install Tasks
- Install system packages (dnf/yum)
- Create directories and set permissions
- Enable Icingaweb2 modules
- Define Icinga2 constants
- Add entries to data lists
- Configure database settings
- Rename/migrate old objects from previous versions

## Post-Install Scripts

### Location
`setup_scripts/post/`

### Naming
Post-install scripts use descriptive names without numbering:

```
restart_icinga_and_run_kickstart.sh
restart_grafana.sh
install_perl_dependencies.sh
add_execution_permissions.sh
remove_old_objects.sh
```

### Common Post-Install Tasks
- Restart Icinga2 (local and/or shared instances)
- Run Director Kickstart Wizard
- Restart Grafana
- Set file permissions
- Clean up temporary files
- Install language-specific dependencies (Perl, Python)

## Required Script Header

Every setup script MUST begin with:

```bash
#!/usr/bin/env bash

NEP_STAGE_DIR=/usr/share/neteye/nep/
SETUP_LIBRARY=${NEP_STAGE_DIR}/setup/library
. ${SETUP_LIBRARY}/setup_scripts/get_arguments_from_command_line.sh
```

This sources the argument library which provides:
- `$neteye_deployment` — deployment type
- `$neteye_node_type` — node role in cluster
- `$neteye_zone` — zone identifier (satellites)
- `$neteye_tenant` — tenant identifier

You can also source additional NetEye utilities:
```bash
. /usr/share/neteye/scripts/rpm-functions.sh
```

This provides:
- `get_neteye_hostname` — returns the NetEye hostname

## Deployment-Aware Branching

Scripts MUST handle all deployment types. Use this pattern:

```bash
#!/usr/bin/env bash

NEP_STAGE_DIR=/usr/share/neteye/nep/
SETUP_LIBRARY=${NEP_STAGE_DIR}/setup/library
. ${SETUP_LIBRARY}/setup_scripts/get_arguments_from_command_line.sh

function my_operation() {
    echo "[i] Performing operation..."
    # implementation here
}

# --- Deployment branching ---

if [[ $neteye_deployment == 'single_node' ]]; then
    my_operation
    exit 0
fi

if [[ $neteye_deployment == 'cluster' ]]; then
    if [[ $neteye_node_type == 'node' ]]; then
        my_operation
        exit 0
    fi
    if [[ $neteye_node_type == 'elastic_only' ]]; then
        # Elastic-only nodes: include if relevant, skip if not
        my_operation
        exit 0
    fi
    if [[ $neteye_node_type == 'voting_only' ]]; then
        # Voting-only nodes typically skip most operations
        exit 0
    fi
fi

if [[ $neteye_deployment == 'satellite' ]]; then
    my_operation
    exit 0
fi

# Catch-all: if none of the branches matched, something is wrong
echo '[!] Fatal: You should not see me!'
exit 255
```

## Environment Variables Reference

| Variable | Values | Description |
|----------|--------|-------------|
| `$neteye_deployment` | `single_node`, `cluster`, `satellite` | Type of NetEye deployment |
| `$neteye_node_type` | `node`, `elastic_only`, `voting_only` | Role within a cluster |
| `$neteye_zone` | Zone name string | Zone identifier for satellites |
| `$neteye_tenant` | Tenant name string | Tenant identifier |

## Exit Codes

| Code | Meaning |
|------|---------|
| `0` | Success |
| `1` | General error |
| `255` | Fatal: unhandled deployment type (should never happen) |

## Best Practices

1. **Always exit explicitly** — every code path must end with `exit 0` or an error exit
2. **Log operations** — use `echo "[i] ..."` for informational messages, `echo "[!] ..."` for errors
3. **Check command results** — verify commands succeeded before continuing:
   ```bash
   dnf install -y some-package
   if [ $? -eq 0 ]; then
       echo ' Done'
   else
       exit 1
   fi
   ```
4. **Idempotent operations** — scripts may run multiple times (on reinstall), so check state before acting:
   ```bash
   if [ ! -f ${CONFIG_FILE} ]; then
       echo "[i] Creating config file"
       touch ${CONFIG_FILE}
   fi
   ```
5. **Use functions** — define reusable functions, then call them in the deployment branching section
6. **Never hardcode hostnames** — use `get_neteye_hostname` or environment variables
