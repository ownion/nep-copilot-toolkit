# NEP Directory Structure Reference

## Minimal NEP (Director objects only)

The simplest possible NEP contains only prerequisites and basket imports:

```
nep-<name>/
├── prerequisites.ini
├── README.md
└── baskets/
    └── import/
        └── nep-<name>-<NN>-<type>.json
```

**Use when:** the NEP only delivers Director configuration objects (templates, commands, data lists) with no extra scripts, plugins, or dashboards.

**Examples in this repo:** `nep-website`

## Standard NEP (with setup scripts and custom files)

```
nep-<name>/
├── prerequisites.ini
├── README.md
├── baskets/
│   ├── import/
│   │   ├── nep-<name>-01-datalist.json
│   │   ├── nep-<name>-02-command.json
│   │   ├── nep-<name>-03-host.json
│   │   ├── nep-<name>-04-service.json
│   │   ├── nep-<name>-05-serviceset.json
│   │   └── nep-<name>-06-automation.json
│   └── import_once/
│       └── nep-<name>-<NN>-<type>.json
├── setup_scripts/
│   ├── pre/
│   │   ├── 00_prepare_dependencies.sh
│   │   └── 01_configure_module.sh
│   └── post/
│       └── restart_services.sh
└── custom_files/
    └── neteye_shared_root/
        └── icinga2/conf/icinga2/conf.d/
            └── nx-<name>-config.conf
```

**Use when:** the NEP needs pre/post installation steps and deploys Icinga2 configuration files.

**Examples in this repo:** `nep-notification-email`, `nep-notification-msteams`

## Full-Featured NEP (all components)

```
nep-<name>/
├── prerequisites.ini
├── README.md
├── baskets/
│   ├── import/
│   ├── import_once/
│   └── import_dev/
├── plugins/
│   ├── check_<function>.sh
│   ├── check_<function>.pl
│   └── check_<function>.py
├── setup_scripts/
│   ├── pre/
│   └── post/
├── custom_files/
│   ├── system_root/
│   │   └── usr/share/icingaweb2/public/img/nep/
│   │       ├── service/
│   │       │   └── <icon>.png
│   │       └── host/
│   │           └── <icon>.png
│   ├── neteye_shared_root/
│   │   └── icinga2/conf/icinga2/
│   │       ├── conf.d/
│   │       └── scripts/
│   └── neteye_local_root/
├── itoa/
│   └── <DashboardName>/
│       ├── <DashboardName>.json
│       └── README.md
└── doc-images/
    └── screenshot.png
```

**Use when:** the NEP delivers monitoring plugins, UI icons, Grafana dashboards, and complex installation logic.

**Examples in this repo:** `nep-common`, `nep-network-base`

## Component Decision Tree

| Need | Component | Directory |
|------|-----------|-----------|
| Define dropdown lists for Director | DataList basket | `baskets/import/<name>-01-datalist.json` |
| Define check commands | Command basket + plugin | `baskets/import/<name>-02-command.json` + `plugins/` |
| Define host templates | HostTemplate basket | `baskets/import/<name>-03-host.json` |
| Define service templates | ServiceTemplate basket | `baskets/import/<name>-04-service.json` |
| Group services together | ServiceSet basket | `baskets/import/<name>-05-serviceset.json` |
| Automate data imports | Automation basket | `baskets/import/<name>-06-automation.json` |
| Install system dependencies | Pre-install script | `setup_scripts/pre/00_install_deps.sh` |
| Configure Icinga2 constants | Pre-install script | `setup_scripts/pre/01_define_constants.sh` |
| Deploy Icinga2 config files | Custom files | `custom_files/neteye_shared_root/icinga2/conf/icinga2/conf.d/` |
| Deploy notification scripts | Custom files | `custom_files/neteye_shared_root/icinga2/conf/icinga2/scripts/` |
| Add UI icons for services/hosts | Custom files | `custom_files/system_root/usr/share/icingaweb2/public/img/nep/` |
| Restart services after install | Post-install script | `setup_scripts/post/restart_services.sh` |
| Provide Grafana dashboards | ITOA directory | `itoa/<DashboardName>/` |
| Objects only needed on first install | One-time basket | `baskets/import_once/<name>-<NN>-<type>.json` |
| Dev/testing objects | Dev basket | `baskets/import_dev/<name>-<NN>-<type>.json` |

## Basket Subdirectory Semantics

| Directory | When Applied | Updatable |
|-----------|-------------|-----------|
| `baskets/import/` | Every `nep-setup install` run | No — objects are overwritten each time |
| `baskets/import_once/` | Only on first installation | Yes — user can modify after initial import |
| `baskets/import_dev/` | Development/testing only | N/A — not used in production |

## Custom Files Deploy Mapping

Files placed under `custom_files/` are copied to the target system with the subdirectory as the root:

| Subdirectory | Target Path on System |
|-------------|----------------------|
| `system_root/` | `/` |
| `neteye_shared_root/` | `/neteye/shared/` |
| `neteye_local_root/` | `/neteye/local/` |

Example: `custom_files/neteye_shared_root/icinga2/conf/icinga2/conf.d/my-config.conf` deploys to `/neteye/shared/icinga2/conf/icinga2/conf.d/my-config.conf`
