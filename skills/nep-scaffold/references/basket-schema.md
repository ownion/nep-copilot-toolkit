# Basket JSON Schema Reference

All basket files are JSON files containing Director objects for the Icinga Director module in NetEye. Each file has a single top-level key matching the object type.

## Object Types by Basket Number

### 01 — DataList

Defines dropdown/selection lists used by Director fields.

```json
{
    "DataList": {
        "[NX] <List Name>": {
            "list_name": "[NX] <List Name>",
            "owner": "root",
            "originalId": "<id>",
            "entries": [
                {
                    "entry_name": "<key>",
                    "entry_value": "<display value>",
                    "format": "string",
                    "allowed_roles": null
                }
            ]
        }
    }
}
```

**Required fields:**
- `list_name` — Must start with `[NX] `
- `owner` — Always `"root"`
- `entries` — Array of entry objects with `entry_name`, `entry_value`, `format`

**Naming:** `[NX] <Descriptive Name> List` (e.g., `[NX] Business Process State type List`)

### 02 — Command

Defines plugin check commands with their arguments.

```json
{
    "Command": {
        "nx-c-<command-name>": {
            "arguments": {
                "--<arg-name>": {
                    "description": "<description>",
                    "value": "$<variable>$",
                    "order": "<number>"
                },
                "-w": {
                    "description": "Warning threshold",
                    "value": "$nx_warning$"
                },
                "-c": {
                    "description": "Critical threshold",
                    "value": "$nx_critical$"
                }
            },
            "command": "/neteye/shared/monitoring/plugins/<plugin-name>",
            "fields": [],
            "methods_execute": "PluginCheck",
            "object_name": "nx-c-<command-name>",
            "object_type": "object",
            "timeout": "60"
        }
    }
}
```

**Required fields:**
- `object_name` — Must start with `nx-c-`
- `command` — Path to the plugin executable
- `methods_execute` — `"PluginCheck"` for check commands, `"PluginNotification"` for notification commands
- `arguments` — Map of argument flags to value definitions
- `object_type` — `"object"` for concrete commands, `"template"` for command templates

**Naming:** `nx-c-<descriptive-name>` (e.g., `nx-c-check-cpu`, `nx-c-mail-html-host-notification`)

### 03 — HostTemplate

Defines host monitoring templates.

```json
{
    "HostTemplate": {
        "nx-ht-<template-name>": {
            "accept_config": true,
            "check_command": "nx-c-<command>",
            "check_interval": "60",
            "max_check_attempts": "3",
            "object_name": "nx-ht-<template-name>",
            "object_type": "template",
            "retry_interval": "30",
            "vars": {
                "nx_variable": "value"
            },
            "fields": [
                {
                    "datafield_id": "<id>",
                    "is_required": "n",
                    "var_filter": null
                }
            ]
        }
    }
}
```

**Required fields:**
- `object_name` — Must start with `nx-ht-`
- `object_type` — Always `"template"`
- `check_command` — Reference to a command defined in basket 02

**Naming:** `nx-ht-<descriptive-name>` (e.g., `nx-ht-linux-server`, `nx-ht-network-switch`)

### 04 — ServiceTemplate

Defines service monitoring templates.

```json
{
    "ServiceTemplate": {
        "nx-st-<template-name>": {
            "check_command": "nx-c-<command>",
            "check_interval": "300",
            "max_check_attempts": "3",
            "object_name": "nx-st-<template-name>",
            "object_type": "template",
            "retry_interval": "60",
            "use_agent": false,
            "vars": {
                "nx_warning": "80",
                "nx_critical": "90"
            },
            "fields": []
        }
    }
}
```

**Required fields:**
- `object_name` — Must start with `nx-st-`
- `object_type` — Always `"template"`
- `check_command` — Reference to a command

**Naming:** `nx-st-<descriptive-name>` (e.g., `nx-st-cpu-usage`, `nx-st-disk-space`)

### 05 — ServiceSet

Groups multiple services that commonly go together.

```json
{
    "ServiceSet": {
        "nx-ss-<set-name>": {
            "object_name": "nx-ss-<set-name>",
            "object_type": "template",
            "assign_filter": null,
            "description": "<description>",
            "services": [
                {
                    "object_name": "nx-s-<service-name>",
                    "imports": ["nx-st-<template>"],
                    "vars": {}
                }
            ]
        }
    }
}
```

**Required fields:**
- `object_name` — Must start with `nx-ss-`

**Naming:** `nx-ss-<descriptive-name>` (e.g., `nx-ss-linux-base`, `nx-ss-network-standard`)

### 06 — Automation (ImportSource / SyncRule)

Defines data import sources and synchronization rules.

**ImportSource:**
```json
{
    "ImportSource": {
        "nx-is-<source-name>": {
            "source_name": "nx-is-<source-name>",
            "provider_class": "Icinga\\Module\\Fileshipper\\ProvidedHook\\Director\\ImportSource",
            "key_column": "<column>",
            "description": "<description>",
            "modifiers": [],
            "settings": {
                "file_format": "csv",
                "file_name": "/path/to/file.csv"
            }
        }
    }
}
```

**SyncRule:**
```json
{
    "SyncRule": {
        "nx-sr-<rule-name>": {
            "rule_name": "nx-sr-<rule-name>",
            "object_type": "host",
            "update_policy": "merge",
            "purge_existing": false,
            "filter_expression": null,
            "sync_properties": [
                {
                    "source_name": "nx-is-<source>",
                    "source_expression": "<column>",
                    "destination_field": "<field>",
                    "priority": "1",
                    "merge_policy": "override"
                }
            ]
        }
    }
}
```

**Naming:**
- Import sources: `nx-is-<name>`
- Sync rules: `nx-sr-<name>`

## Variable Naming Convention

All custom variables defined in NEP objects should use the `nx_` prefix:
- `$nx_warning$` — warning threshold
- `$nx_critical$` — critical threshold
- `$nx_<custom>$` — any NEP-specific variable

## Object Relationships

```
DataList (01) ← referenced by → Command fields (02)
Command (02) ← used by → HostTemplate (03), ServiceTemplate (04)
HostTemplate (03) ← assigned → ServiceSet (05)
ServiceTemplate (04) ← grouped in → ServiceSet (05)
ImportSource (06) ← linked to → SyncRule (06)
```
