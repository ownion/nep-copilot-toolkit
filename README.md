# NEP Copilot Toolkit

Agent, skills and instructions for GitHub Copilot to create and document [NetEye Extension Packs (NEP)](https://github.com/neteye-platform/nep).

## Contents

| Path | Description |
|------|-------------|
| `agents/nep.agent.md` | Custom agent `nep` for creating and validating NEPs |
| `skills/nep-scaffold/` | Skill to scaffold a new NEP (templates and references) |
| `skills/nep-docs/` | Skill to generate or update NEP README documentation |
| `instructions/nep-conventions.instructions.md` | NEP module conventions |

## Agent Skills standard

The skills in `skills/` follow the [Agent Skills](https://agentskills.io/specification) open standard: each skill is a directory with a `SKILL.md` (YAML frontmatter plus instructions) and optional `references/` and `assets/`. The agent and instructions files are Copilot-specific and are not part of the standard.

Validate the skills with the reference library (CI runs the same check on every push and pull request touching `skills/`, see `.github/workflows/validate-skills.yml`):

```powershell
pip install "git+https://github.com/agentskills/agentskills.git#subdirectory=skills-ref"
skills-ref validate skills\nep-docs
```

## Installation

Copy each folder into the matching location under `~\.copilot`:

```powershell
Copy-Item agents\* ~\.copilot\agents\ -Recurse
Copy-Item skills\* ~\.copilot\skills\ -Recurse
Copy-Item instructions\* ~\.copilot\instructions\ -Recurse
```
