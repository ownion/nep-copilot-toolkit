# NEP Copilot Toolkit

Agent, skills and instructions for GitHub Copilot to create and document [NetEye Extension Packs (NEP)](https://github.com/neteye-platform/nep).

## Contents

| Path | Description |
|------|-------------|
| `agents/nep.agent.md` | Custom agent `nep` for creating and validating NEPs |
| `skills/nep-scaffold/` | Skill to scaffold a new NEP (templates and references) |
| `skills/nep-docs/` | Skill to generate or update NEP README documentation |
| `instructions/nep-conventions.instructions.md` | NEP module conventions |

## Installation

Copy each folder into the matching location under `~\.copilot`:

```powershell
Copy-Item agents\* ~\.copilot\agents\ -Recurse
Copy-Item skills\* ~\.copilot\skills\ -Recurse
Copy-Item instructions\* ~\.copilot\instructions\ -Recurse
```
