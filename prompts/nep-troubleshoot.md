---
name: "nep-troubleshoot"
description: "Interactive troubleshooting: common NEP errors, diagnostic steps, fixes, validation results."
---

# NEP Troubleshooting Guide

Interactive troubleshooting for common NEP issues. Diagnose problems and get step-by-step fixes.

## Common Issues & Solutions

### 1. **NEP Won't Install**

**Symptoms:**

- Installation fails mid-process
- Error: "Basket JSON invalid"
- Error: "Setup script failed"

**Diagnostic Steps:**

```bash
# Step 1: Validate NEP structure
/nep-validate <nep-name>

# Step 2: Check basket JSON syntax
jq . baskets/import/*.json

# Step 3: Check prerequisites.ini
cat prerequisites.ini

# Step 4: Check setup script permissions
ls -l setup_scripts/pre/
chmod +x setup_scripts/pre/*.sh
```

**Common Fixes:**

- [ ] Baskets have invalid JSON → Fix with `/nep-validate-baskets`
- [ ] Missing `[Director]` section → Add to prerequisites.ini
- [ ] Setup scripts not executable → Run `chmod +x setup_scripts/**/*.sh`
- [ ] Object naming wrong → Run `/nep-name-check`

---

### 2. **Director Objects Not Importing**

**Symptoms:**

- Baskets import but no objects appear in Director
- Error: "Object nx-c-* already exists"
- Error: "Invalid object name format"

**Diagnostic Steps:**

```bash
# Check object names have nx- prefix
grep -r '"nx-' baskets/

# Check for duplicate object names
grep -r 'nx-c-' baskets/ | sort | uniq -d

# Validate basket JSON structure
/nep-validate-baskets <nep-name>
```

**Common Fixes:**

- [ ] Missing `nx-` prefix → Run `/nep-name-check` to fix
- [ ] Duplicate object names → Rename one to be unique
- [ ] Object type mismatch → Ensure basket NN matches content (01=DataList, 02=Command, etc.)
- [ ] Invalid JSON → Use `/nep-validate-baskets` to find syntax errors

---

### 3. **Setup Scripts Failing**

**Symptoms:**

- Pre/post setup stops mid-installation
- Error: "Unknown deployment type"
- Error: ". ${SETUP_LIBRARY}/... not found"

**Diagnostic Steps:**

```bash
# Check script has correct shebang
head -1 setup_scripts/pre/*.sh
# Should output: #!/usr/bin/env bash

# Check script sources setup library
grep 'SETUP_LIBRARY' setup_scripts/pre/*.sh

# Check deployment type handling
grep -A5 'case ${DEPLOYMENT_TYPE}' setup_scripts/pre/*.sh
```

**Common Fixes:**

- [ ] Wrong shebang → Change to `#!/usr/bin/env bash`
- [ ] Missing setup library source → Add `. ${SETUP_LIBRARY}/setup_scripts/get_arguments_from_command_line.sh`
- [ ] Missing deployment type → Add `satellite` branch if missing
- [ ] Exit code not 255 on unknown type → Set `exit 255` as fallback

---

### 4. **Plugins Not Working**

**Symptoms:**

- Monitoring checks return UNKNOWN
- Error: "Command not found"
- Error: "exit code 127"

**Diagnostic Steps:**

```bash
# Check plugin is executable
ls -l plugins/

# Check plugin exit codes
./plugins/nep-example_*.sh && echo $?

# Check plugin references in Director Command
grep 'plugin' baskets/import/nep-example-02-command.json
```

**Common Fixes:**

- [ ] Plugin not executable → `chmod +x plugins/*.sh`
- [ ] Wrong exit code → Fix to 0, 1, 2, or 3
- [ ] Plugin path wrong in Command object → Point to correct path
- [ ] Missing dependencies → Add to pre-install setup script

---

### 5. **Documentation Out of Sync**

**Symptoms:**

- README.md doesn't match actual NEP structure
- Components documented but not implemented
- Installation instructions incorrect

**Diagnostic Steps:**

```bash
# Check actual components vs documented
ls -la baskets/import/*.json
ls -la plugins/
ls -la setup_scripts/pre/

# Generate fresh documentation
/nep-docs <nep-name>
```

**Common Fixes:**

- [ ] Outdated README → Run `/nep-docs` to auto-generate
- [ ] Missing section → Add to README manually or use `/nep-docs-audit`
- [ ] Component count wrong → Update prerequisites.ini `[Director]` section

---

### 6. **Dependency Issues**

**Symptoms:**

- Error: "Dependency not found"
- Error: "Version conflict"
- Objects from other NEP undefined

**Diagnostic Steps:**

```bash
# Check declared dependencies
grep -A5 '\[NetEyeExtensionPacks\]' prerequisites.ini

# Check object references to other NEPs
grep -r 'nx-' baskets/ | grep -v 'this-nep-name'

# Analyze dependency tree
/nep-dependency-analyzer <nep-name>
```

**Common Fixes:**

- [ ] Missing dependency declaration → Add to prerequisites.ini `[NetEyeExtensionPacks]`
- [ ] Version conflict → Update version requirement or check installed version
- [ ] Wrong object reference → Verify object exists in dependency NEP

---

## Interactive Troubleshooter

**What's the issue?**

```text
1. NEP won't install
2. Director objects not importing
3. Setup scripts failing
4. Plugins not working
5. Documentation out of sync
6. Dependency issues
7. Naming convention violations
8. Something else
```

**Choose an option above, and I'll walk through diagnostics and fixes.**

## Validation Tools Available

| Tool | Use Case |
| ------ | ---------- |
| `/nep-validate` | Full NEP structure audit |
| `/nep-validate-baskets` | JSON syntax and object naming |
| `/nep-name-check` | Naming convention violations |
| `/nep-dependency-analyzer` | Dependency tree and conflicts |
| `/nep-docs-audit` | Documentation completeness |
| `/nep-show-structure` | Visual directory tree |

## Get Help

If the issue is not listed here:

1. Run `/nep-validate` to get a full report
2. Provide the validation output
3. I'll diagnose and suggest fixes

---
**Need quick reference?** Try `/nep-conventions-help` for naming rules.
