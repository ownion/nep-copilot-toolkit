---
name: nep-docs
description: "Generate or update NEP documentation (README.md) from existing NEP module structure. Scans baskets, plugins, setup scripts, custom files, and ITOA dashboards to auto-populate documentation tables and sections. Use when writing NEP docs, updating README after changes, or reviewing documentation completeness."
license: MIT
metadata:
  version: "0.1.0"
---

# NEP Documentation Generator

## When to Use

- Generating a README.md for a new NEP module
- Updating documentation after adding/removing components
- Reviewing documentation completeness against actual NEP contents
- Creating documentation from an undocumented existing NEP

## Procedure

### Step 1: Scan NEP Directory

Read the target NEP directory structure to identify which components exist:

```bash
Check for existence of:
├── prerequisites.ini       → Required
├── baskets/import/         → Director objects section
├── baskets/import_once/    → One-time import objects
├── plugins/                → Plugin commands section
├── setup_scripts/pre/      → Pre-install instructions
├── setup_scripts/post/     → Post-install instructions
├── custom_files/           → Custom configuration files
├── itoa/                   → ITOA Dashboard section
└── doc-images/             → Screenshots available
```

### Step 2: Parse prerequisites.ini

Extract from `prerequisites.ini`:

- NEP name and version → title and installation command
- NetEye version → prerequisites table
- NEP dependencies → prerequisites table rows
- Required modules → modules table

**Mapping to README:**

```ini
[NEP] name        → # Title, installation command
[NEP] version     → (internal reference)
[NetEye] version  → Prerequisites table: NetEye row
[NetEye] modules  → Required NetEye Modules table
[NetEyeExtensionPacks] → Prerequisites table: dependency rows
```

### Step 3: Extract Objects from Baskets

For each basket JSON file in `baskets/import/` and `baskets/import_once/`:

1. Read the JSON file
2. Extract object names by top-level key type:
   - `DataList` → list in Packet Contents
   - `Command` → Commands table with `object_name` and `command` path
   - `HostTemplate` → Host Templates list
   - `ServiceTemplate` → Service Templates list
   - `ServiceSet` → Service Sets list with contained services
   - `ImportSource` → Automation: Import Sources table
   - `SyncRule` → Automation: Sync Rules table

3. For `import_once/` objects, mark as "Editable: Yes"
4. For `import/` objects, mark as "Editable: No"

**This replicates the logic from `get_full_objects_list.sh`** which uses jq to extract:

```text
.DataList[] | .list_name
.Command[] | .object_name
.HostTemplate[] | .object_name
.ServiceTemplate[] | .object_name
.ServiceSet[] | .object_name
.ImportSource[] | .source_name
.SyncRule[] | .rule_name
```

### Step 4: Catalog Custom Files

Scan `custom_files/` subdirectories:

- List Icinga2 configuration files (`.conf`) → Director/Icinga Objects table
- List notification/helper scripts → Commands table
- List icons (`.png`) → mention in Packet Contents

### Step 5: List Plugins

For each file in `plugins/`:

- Extract the filename
- Read the first comment block for description
- Map to Commands table entries

### Step 6: List ITOA Dashboards

For each subdirectory in `itoa/`:

- Read the dashboard JSON to extract `title`
- Read the README.md if present for description
- Add to Dashboard ITOA section

### Step 7: Assemble README.md

Use the [documentation template](./references/doc-template-full.md) as the structure.
Section-by-section assembly:

| Section | Data Source |
| --------- | ----------- |
| Title & Description | `prerequisites.ini` NEP name + user-provided description |
| Prerequisites table | `prerequisites.ini` `[NetEye]` + `[NetEyeExtensionPacks]` |
| Required Modules | `prerequisites.ini` `[NetEye]` modules |
| External Dependencies | User-provided or "None" |
| Installation | Standard template with NEP name |
| Director/Icinga Objects | Basket JSONs + custom_files `.conf` inspection |
| Host Templates | Basket 03 objects |
| Service Templates | Basket 04 objects |
| Service Sets | Basket 05 objects |
| Commands | Basket 02 objects + plugin files |
| Notifications | Custom files notification templates |
| Automation | Basket 06 objects |
| Tornado Rules | User-provided or "None" |
| Dashboard ITOA | `itoa/` subdirectories |
| Metrics | Extracted from command arguments (perfdata) or user-provided |
| Usage | User-provided examples |

### Step 8: Validate Completeness

After generating, check:

- [ ] All existing baskets are represented in the documentation
- [ ] All plugins are listed in the Commands section
- [ ] All ITOA dashboards are mentioned
- [ ] Prerequisites match `prerequisites.ini` exactly
- [ ] Installation command uses correct NEP name
- [ ] No placeholder text remains (no `{{...}}` or `_Lorem ipsum_`)

Flag any sections that could not be auto-populated and need manual input.

## Output Format

Generate a complete Markdown README.md file following the rules below.
Include a comment at the top if any sections need manual completion:

```markdown
<!-- NOTE: The following sections need manual completion: Usage, Metrics -->
```

### Markdownlint and Line Length

Apply these rules to every README generated or updated by this skill, including
NEP and ITOA dashboard documentation:

- Read the target repository's markdownlint configuration before writing.
- Follow its enabled rules and configured `MD013` line-length limit.
  If unset, wrap prose and lists at markdownlint's default of 80 characters.
- Wrap long prose in templates and examples too; do not copy overlong lines
  unchanged into the generated README.
- Keep table rows on a single line. If a table exceeds the limit and the
  configuration does not already exempt tables, disable only `MD013` around
  that table and restore it immediately afterward:

  ```markdown
  <!-- markdownlint-disable MD013 -->

  | Object Type | Object Name | Editable | Containing File |
  | --- | --- | --- | --- |
  | Director Command | nx-c-my-check | No | baskets/import/nep-name-02-command.json |

  <!-- markdownlint-enable MD013 -->
  ```

- Do not disable markdownlint globally or exempt surrounding prose.
- Run the target repository's existing Markdown lint command on changed
  READMEs. Fix violations; if no command is available, report that lint was
  not run and check formatting and line lengths manually.

## Reference

For the complete documentation template with all sections and formatting guidance,
see [doc-template-full.md](./references/doc-template-full.md).
