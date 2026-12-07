---
name: "nep-conventions-help"
description: "Quick reference card for naming rules, directory structure, prerequisites, exit codes."
---

# NEP Conventions Quick Reference

**TL;DR** cheat sheet for NEP conventions. For detailed guides, see the linked references.

## NEP Directory Name

```text
✓ nep-category[-subcategory]
✗ nep-category_subcategory (use hyphens, not underscores)
✗ NEP-Category (must be lowercase)
✗ nepexample (must include category)

Examples:
  nep-network-dns
  nep-database-mysql
  nep-monitoring-custom
  nep-notification
```

## Basket Files

```text
Format: <nep-name>-<NN>-<type>.json

NN Order (01-06):
  01 = DataList
  02 = Command
  03 = HostTemplate
  04 = ServiceTemplate
  05 = ServiceSet
  06 = Automation/ImportSource/SyncRule

✓ nep-example-01-datalist.json
✓ nep-example-02-command.json
✗ nep-example-1-datalist.json (NN must be 01, not 1)
✗ nep-example-02-datalists.json (type singular, not plural)
```

## Director Object Naming (nx- Prefix)

```text
Inside basket JSON files:

✓ "nx-c-check-name" (Command)
✓ "nx-ht-host-template" (HostTemplate)
✓ "nx-st-service-template" (ServiceTemplate)
✓ "nx-ss-service-set" (ServiceSet)
✓ "nx-ut-utility-name" (Utility)
✓ "nx-n-notification" or "nx-nt-template" (Notification)
✓ "[NX] DataList Name" (DataList - brackets format)

✗ "check-name" (missing nx-c- prefix)
✗ "nep-example-host" (wrong prefix pattern)
```

## Setup Scripts

```text
Pre-install (numbered, sequential):
  Location: setup_scripts/pre/
  Format: NN_description.sh (NN = 00, 01, 02, ...)
  
  ✓ 00_install-dependencies.sh
  ✓ 01_create-users.sh
  ✓ 02_prepare-directories.sh
  ✗ 1_install.sh (NN must be 00, not 1)
  ✗ 00-install.sh (use underscore, not hyphen)

Post-install (descriptive names, any order):
  Location: setup_scripts/post/
  Format: descriptive_name.sh
  
  ✓ configure-services.sh
  ✓ register-monitoring.sh
  ✗ 00_configure.sh (no numbering for post)
```

## Setup Script Template

```text
#!/usr/bin/env bash
. ${SETUP_LIBRARY}/setup_scripts/get_arguments_from_command_line.sh

case ${DEPLOYMENT_TYPE} in
  single_node)
    # single-node logic
    ;;
  cluster)
    case ${NODE_TYPE} in
      cluster) # logic ;;
      elastic_only) # logic ;;
      voting_only) # logic ;;
      *) echo "Unknown: ${NODE_TYPE}" >&2; exit 255 ;;
    esac
    ;;
  satellite)
    # satellite logic
    ;;
  *)
    echo "Unknown: ${DEPLOYMENT_TYPE}" >&2
    exit 255
    ;;
esac
```

## Plugin Exit Codes (Nagios)

```text
0 = OK            (service functioning normally)
1 = WARNING       (service functioning, warning condition)
2 = CRITICAL      (service not functioning or critical)
3 = UNKNOWN       (insufficient data to determine status)

Output format:
  <status-text> | <label>=<value>;[warn];[crit];[min];[max]

Example:
  OK - CPU usage 45% | usage=45%;80;90;0;100
```

## prerequisites.ini Sections

```ini
[NEP]
name = nep-category-name
version = 0.0.1
description = One line description
author = Your Name

[System]
os = Linux
# system_requirement = key = value

[NetEye]
version = >=4.44

[NetEyeExtensionPacks]
nep-common = >=0.0.1
nep-other = >=1.0.0

[Director]
# Object type counts
# datalist = 2
# command = 3
# hosttemplates = 5
```

## Directory Structure (Full)

```text
nep-example/
├── baskets/
│   ├── import/                    (required)
│   │   ├── nep-example-01-datalist.json
│   │   ├── nep-example-02-command.json
│   │   └── ...
│   └── import_once/               (optional)
├── plugins/                        (optional)
│   └── nep-example_*.sh
├── setup_scripts/
│   ├── pre/                       (optional)
│   │   └── NN_*.sh
│   └── post/                      (optional)
│       └── *.sh
├── custom_files/                  (optional)
│   ├── system_root/
│   ├── neteye_shared_root/
│   └── neteye_local_root/
├── itoa/                          (optional)
│   └── *.json (Grafana exports)
│   └── *-readme.md
├── doc-images/                    (optional)
│   └── *.png, *.jpg
├── prerequisites.ini              (required)
└── README.md                      (required)
```

## Common Mistakes

| Mistake | ❌ | ✓ Fix |
| --------- | ---- | ---- |
| Underscore in NEP name | `nep_example` | `nep-example` |
| Wrong NN format | `nep-example-1-datalist.json` | `nep-example-01-datalist.json` |
| Missing nx- prefix | `"mysql-check"` | `"nx-c-mysql-check"` |
| Plural types | `nep-example-02-commands.json` | `nep-example-02-command.json` |
| Wrong setup numbering | `nep/setup_scripts/post/00_*.sh` | `nep/setup_scripts/post/*.sh` |
| Invalid exit code | `exit 4` | `exit 0,1,2, or 3` |
| Wrong basket type order | HostTemplate before DataList | Follow NN: 01-06 |

## Version Numbering (SemVer)

```bash
<major>.<minor>.<patch>

0.0.1 → 0.0.2 (bug fix)
0.0.1 → 0.1.0 (new feature)
0.1.0 → 1.0.0 (major release)

Initial version: 0.0.1
```

## Useful Links

- Full guide: See `nep-conventions.instructions.md`
- NEP Repository: <https://github.com/neteye-platform/nep>
- Skills: `/nep-scaffold`, `/nep-validate`, `/nep-docs`
- Schema reference: `skills/nep-scaffold/references/basket-schema.md`

## Quick Test

**Is your NEP ready?** Check these:

- [ ] Directory name: `nep-<category>[-<subcategory>]`
- [ ] Basket files: `nep-name-NN-type.json` (NN: 01-06)
- [ ] All objects: `nx-` prefix or `[NX]` format
- [ ] Setup scripts: `pre/NN_*.sh`, `post/*.sh`
- [ ] Exit codes: 0, 1, 2, 3 only
- [ ] prerequisites.ini: All 5 sections present
- [ ] README.md: Exists and documented

**Run validation**: `/nep-validate`

---
**Need help?** Ask for specific prompt: `/nep-quick-start`, `/nep-name-check`, `/nep-validate-baskets`
