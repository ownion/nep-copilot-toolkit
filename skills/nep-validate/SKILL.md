---
name: nep-validate
description: "Validate an existing NetEye Extension Pack (NEP) against the NEP conventions: directory layout, prerequisites.ini sections, basket naming and nx- prefixes, setup script headers and deployment branching, plugin exit codes, ITOA dashboards and README. Use when reviewing, auditing or checking a NEP before release."
license: MIT
metadata:
  version: "0.1.0"
---

# NEP Validation Skill

## When to Use

- Auditing an existing NEP before a release or pull request
- Checking a NEP after `/nep-scaffold` added components
- Reviewing a NEP written by someone else for convention compliance

This skill is read-only: report findings, do not modify files unless the user asks for fixes.

## Procedure

1. **Locate the NEP**: directory named `nep-<category>[-<subcategory>]`. If several exist, validate each one.
2. **Run every check below** and record result as PASS, FAIL or WARN with file and line.
3. **Report** using the output format at the end.

## Checks

### Structure

- `prerequisites.ini` exists (FAIL if missing)
- Only known folders are used: `baskets/{import,import_once,import_dev}`, `plugins`, `setup_scripts/{pre,post}`, `custom_files/{system_root,neteye_shared_root,neteye_local_root}`, `itoa`, `doc-images` (WARN on others)
- The `setup/` directory is untouched (it is the NEP installer tool)

### prerequisites.ini

- Sections `[NEP]`, `[System]`, `[NetEye]`, `[NetEyeExtensionPacks]`, `[Director]` are all present
- `[NEP] name` equals the directory name and `version` is semantic (`major.minor.patch`)
- `[NetEye] version` is at least `>=4.44`

### Baskets

- File names match `<nep-name>-<NN>-<type>.json` with NN in 01-06 (01 datalist, 02 command, 03 host, 04 service, 05 serviceset, 06 automation)
- Each file is valid JSON and its top-level key matches the type (`DataList`, `Command`, `HostTemplate`, `ServiceTemplate`, `ServiceSet`, `ImportSource`/`SyncRule`)
- Object names use the prefix `nx-c-`, `nx-ht-`, `nx-st-`, `nx-ss-`, `nx-ut-`, `nx-n-`/`nx-nt-`; data lists use `[NX] <Name>`

### Setup scripts

- Files in `pre/` are numbered (`00_`, `01_`, ...) with no gaps or duplicates; files in `post/` are descriptive names
- Shebang is `#!/usr/bin/env bash` and the script sources `${SETUP_LIBRARY}/setup_scripts/get_arguments_from_command_line.sh`
- `single_node`, `cluster` (node, elastic_only, voting_only) and `satellite` are all handled, with the fatal `exit 255` fallback

### Plugins

- Exit codes are limited to 0, 1, 2, 3 (OK, WARNING, CRITICAL, UNKNOWN)
- Output follows `STATUS: message | perfdata`
- Files are executable-language scripts (`.sh`, `.pl`, `.py`) or compiled binaries

### ITOA and documentation

- Each `itoa/<DashboardName>/` contains `<DashboardName>.json` and `README.md`
- `README.md` exists and follows the structure in the `nep-docs` skill's `references/doc-template-full.md`; every basket, plugin and dashboard in the NEP is documented
- Every NEP and ITOA README follows the
  "Markdownlint and line length" rules of the `nep-docs` skill:
  use the target repository's configuration and line-length limit (80 if unset).
- Overlong tables may have scoped `markdownlint-disable MD013` and
  `markdownlint-enable MD013` comments; surrounding prose remains checked.
- Run the existing Markdown lint command on the READMEs. Report violations as
  FAIL and unavailable lint tooling as WARN; check line lengths manually
  when the command is unavailable.

## Output Format

Provide a table with columns `Result | Area | File | Detail`, then a summary line with the number of FAIL and WARN items and the most important fixes. Offer `/nep-scaffold` (add missing components) or `/nep-docs` (fix documentation) for follow-up.

## Reference Documents

Provided by the `nep-scaffold` skill:

- `references/nep-structure.md` - NEP structure reference
- `references/basket-schema.md` - basket JSON schema
- `references/setup-scripts-guide.md` - setup scripts guide
