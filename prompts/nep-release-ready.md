---
name: "nep-release-ready"
description: "Pre-release validation: validate NEP, check conventions, generate checklist."
---

# NEP Release Readiness Check

Ensure your NEP meets all conventions and is ready for release. This prompt runs a comprehensive validation and generates a release checklist.

## Validation Checks

1. **Directory Structure** (`/nep-validate`)
   - Required folders exist: `baskets/`, `prerequisites.ini`, `README.md`
   - No unexpected folders outside allowed set

2. **Prerequisites.ini**
   - All required sections present: `[NEP]`, `[System]`, `[NetEye]`, `[NetEyeExtensionPacks]`, `[Director]`
   - NEP name matches directory
   - Version is semantic (major.minor.patch)
   - NetEye version requirement ≥ 4.44

3. **Basket Naming**
   - File names: `<nep-name>-<NN>-<type>.json` (NN: 01-06)
   - Type mapping: 01=DataList, 02=Command, 03=HostTemplate, 04=ServiceTemplate, 05=ServiceSet, 06=Automation
   - Valid JSON in all files

4. **Director Objects**
   - All objects use `nx-` prefix (e.g., `nx-c-`, `nx-ht-`, `nx-st-`, `nx-ss-`)
   - DataLists use `[NX] <Name>` format

5. **Setup Scripts**
   - Files in `pre/` are numbered (`00_`, `01_`, etc.) with no gaps
   - Shebang: `#!/usr/bin/env bash`
   - Source setup library: `. ${SETUP_LIBRARY}/setup_scripts/get_arguments_from_command_line.sh`
   - Handle all deployment types: `single_node`, `cluster`, `satellite`

6. **README.md**
   - Exists and follows documentation template
   - Components documented match actual files

## Release Checklist

- [ ] All validation checks passed
- [ ] `prerequisites.ini` complete and correct
- [ ] Basket JSON files valid and properly named
- [ ] Director object prefixes correct
- [ ] Setup scripts deployment-aware
- [ ] README.md up to date
- [ ] Grafana dashboards (ITOA) exported if present
- [ ] Plugin logic implemented and tested
- [ ] No debug code or secrets in files
- [ ] Version bumped in `prerequisites.ini`

## Remaining Manual Steps

- **Grafana dashboards**: Export from Grafana to `itoa/` (agent won't generate JSON)
- **Plugin logic**: Implement actual monitoring check logic
- **Testing**: Verify basket objects import correctly to NetEye
- **Dependencies**: Confirm all prerequisite NEPs are correct

---
**Related skills:** [`/nep-validate`](../skills/nep-validate/SKILL.md)
