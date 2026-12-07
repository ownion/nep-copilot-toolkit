# NEP Copilot Toolkit

Agent, skills and instructions for GitHub Copilot to create and document [NetEye Extension Packs (NEP)](https://github.com/neteye-platform/nep).

## Contents

| Path | Description |
| ------ | ------------- |
| `agents/nep.agent.md` | General NEP custom agent and model-routing policy |
| `agents/nep-scaffold.agent.md` | Scaffolding agent using `GPT-5.3-Codex` |
| `agents/nep-docs.agent.md` | Documentation agent using `Claude Haiku 4.5` |
| `agents/nep-validate.agent.md` | Read-only validation agent using `Claude Haiku 4.5` |
| `prompts/` | NEP-focused prompts for quick access to common workflows |
| `skills/nep-scaffold/` | Skill to scaffold a new NEP (templates and references) |
| `skills/nep-docs/` | Skill to generate or update NEP README documentation |
| `skills/nep-validate/` | Skill to validate NEP structure and conventions |
| `instructions/nep-conventions.instructions.md` | NEP module conventions |

## Agent Skills standard

The skills in `skills/` follow the [Agent Skills](https://agentskills.io/specification) open standard: each skill is a directory with a `SKILL.md` (YAML frontmatter plus instructions) and optional `references/` and `assets/`. The agent and instructions files are Copilot-specific and are not part of the standard.

Validate the skills with the reference library (CI runs the same check on every push and pull request touching `skills/`, see `.github/workflows/validate-skills.yml`):

```sh
pip install "git+https://github.com/agentskills/agentskills.git#subdirectory=skills-ref"
skills-ref validate skills/nep-docs
```

## Installation

Copy each folder into the matching location under `~\.copilot`:

```powershell
Copy-Item agents\* ~\.copilot\agents\ -Recurse
Copy-Item prompts\* ~\.copilot\prompts\ -Recurse
Copy-Item skills\* ~\.copilot\skills\ -Recurse
Copy-Item instructions\* ~\.copilot\instructions\ -Recurse
```

## Quick Start

After installation, type `/nep-` in VS Code Chat to see available prompts:

- `/nep-release-ready` - Pre-release validation
- `/nep-conventions-help` - Quick reference for naming rules

For more details, see `/nep-index.md` in the `prompts/` folder.
