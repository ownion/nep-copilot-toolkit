---
name: nep-scaffold
description: "Scaffold new NetEye Extension Packs (NEP) with correct directory structure, prerequisites.ini, basket JSONs, setup scripts, plugins, custom files, ITOA dashboards, and README documentation. Use when creating a new NEP from scratch, adding components to a NEP, or generating NEP documentation."
license: MIT
metadata:
  version: "0.1.0"
---

# NEP Scaffolding Skill

## When to Use

- Creating a brand-new NEP module from scratch
- Adding a component to an existing NEP (basket, plugin, setup script, dashboard)
- Initializing an empty NEP structure with proper conventions
- Validating an existing NEP's structure for completeness

## Workflow 1: Create a New NEP

Follow these steps in order:

### Step 1: Gather Requirements

Ask the user (or infer from context):

- **NEP name**: Must follow `nep-<category>[-<subcategory>]` format
- **Description**: One-line purpose of the NEP
- **Category**: What domain? (network, database, notification, server, storage, monitoring, etc.)
- **Dependencies**: Which other NEPs does it depend on? (at minimum, `nep-common`)
- **NetEye version**: Minimum NetEye version (default: `>=4.44`)
- **Components needed**: Which optional components? (plugins, setup scripts, custom files, ITOA dashboards)

### Step 2: Create Directory Structure

Create the NEP directory at the repository root. All NEPs need at minimum:

```sh
<nep-name>/
├── prerequisites.ini
├── README.md
└── baskets/
    └── import/
```

Based on requirements, also create:

- `baskets/import_once/` — if there are one-time import objects
- `plugins/` — if the NEP includes monitoring check plugins
- `setup_scripts/pre/` — if pre-install steps are needed
- `setup_scripts/post/` — if post-install steps are needed
- `custom_files/system_root/` — if deploying system-wide files
- `custom_files/neteye_shared_root/` — if deploying shared Icinga configs
- `custom_files/neteye_local_root/` — if deploying node-local files
- `itoa/` — if providing Grafana dashboards
- `doc-images/` — if documentation includes screenshots

### Step 3: Generate prerequisites.ini

Use the template at [prerequisites.ini.template](./assets/templates/prerequisites.ini.template).

Replace placeholders:

- `{{NEP_NAME}}` → the NEP name (e.g., `nep-my-module`)
- `{{VERSION}}` → `0.0.1` for new NEPs
- `{{NETEYE_VERSION}}` → minimum NetEye version (e.g., `>=4.44`)
- `{{DEPENDENCIES}}` → one line per dependency: `nep-common = ">=0.5.6"`

### Step 4: Generate Basket Stubs

Create only the baskets the NEP actually needs. Use the templates in [./assets/templates/](./assets/templates/):

| Basket | Template | When to Include |
|--------|----------|----------------|
| 01 - DataList | [basket-01-datalist.json.template](./assets/templates/basket-01-datalist.json.template) | NEP defines dropdown/selection lists |
| 02 - Command | [basket-02-command.json.template](./assets/templates/basket-02-command.json.template) | NEP defines check commands |
| 03 - Host | [basket-03-host.json.template](./assets/templates/basket-03-host.json.template) | NEP defines host templates |
| 04 - Service | [basket-04-service.json.template](./assets/templates/basket-04-service.json.template) | NEP defines service templates |
| 05 - ServiceSet | [basket-05-serviceset.json.template](./assets/templates/basket-05-serviceset.json.template) | NEP defines service sets |
| 06 - Automation | [basket-06-automation.json.template](./assets/templates/basket-06-automation.json.template) | NEP defines import sources or sync rules |

File naming: `<nep-name>-<NN>-<type>.json` (e.g., `nep-my-module-02-command.json`)

### Step 5: Generate Setup Scripts

If the NEP needs pre-install or post-install scripts:

- **Pre-install**: Use [setup-script-pre.sh.template](./assets/templates/setup-script-pre.sh.template). Number them sequentially (`00_`, `01_`, `02_`...).
- **Post-install**: Use [setup-script-post.sh.template](./assets/templates/setup-script-post.sh.template). Use descriptive names.

All scripts MUST:

1. Source the setup library
2. Handle all deployment types (single_node, cluster, satellite)
3. Exit with appropriate codes

### Step 6: Generate Plugin Stubs

If the NEP includes monitoring plugins, use [plugin-check.sh.template](./assets/templates/plugin-check.sh.template).

Plugins MUST:

- Use Nagios-compatible exit codes (0=OK, 1=WARNING, 2=CRITICAL, 3=UNKNOWN)
- Output in format: `STATUS: message | perfdata`
- Accept `-w` (warning) and `-c` (critical) threshold arguments

### Step 7: Generate README.md

Use [README.md.template](./assets/templates/README.md.template) to create the documentation.

Populate sections based on the components created in previous steps. Use the `nep-docs` skill (its `references/doc-template-full.md`) for detailed guidance on each section.

For every README created or updated, including ITOA dashboard READMEs, follow
the "Markdownlint and line length" rules of the `nep-docs` skill.
Respect the target repository's line-length limit (80 characters if unset).
Only exempt overlong tables from `MD013`, with scoped disable/enable comments.
Wrap template prose as needed and run the existing Markdown lint command.

### Step 8: Report Results

Provide the user with:

1. A tree view of all created files
2. A list of placeholders that need manual completion
3. Next steps (implement plugin logic, export Grafana dashboards, populate basket objects from Director)

## Workflow 2: Add Component to Existing NEP

1. **Read the existing NEP structure** — understand what's already there
2. **Determine the component type** — basket, plugin, setup script, dashboard, custom file
3. **Apply the appropriate template** from [./assets/templates/](./assets/templates/)
4. **Follow naming conventions** — check existing files for numbering continuity
5. **Update README.md** if the component adds new objects or capabilities

## Workflow 3: Validate NEP Structure

Check an existing NEP for:

1. `prerequisites.ini` exists and has all 5 sections
2. Basket files follow `<nep-name>-<NN>-<type>.json` naming
3. Setup scripts have the standard header (shebang + library sourcing)
4. Setup scripts handle all deployment types
5. Plugin scripts use standard exit codes
6. Director objects use the `nx-` prefix
7. README.md follows the doc-template structure

## Reference Documents

For detailed specifications, consult:

- [NEP Structure Reference](./references/nep-structure.md) - complete directory layouts and decision tree
- [Basket JSON Schema](./references/basket-schema.md) - object types, required fields, naming
- [Setup Scripts Guide](./references/setup-scripts-guide.md) - lifecycle, variables, branching patterns
