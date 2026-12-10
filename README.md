# NEP Copilot Toolkit

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Dynamic JSON Badge](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fownion%2Fnep-copilot-toolkit%2Frefs%2Fheads%2Fmain%2Fpackage.json&query=%24.version&label=Version)
[![Skills](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Fownion%2Fnep-copilot-toolkit%2Fcontents%2Fskills%3Fref%3Dmain&query=%24.length&label=Skills&color=brightgreen&logo=agentskills)](skills/)
[![Agents](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Fownion%2Fnep-copilot-toolkit%2Fcontents%2Fagents%3Fref%3Dmain&query=%24.length&label=Agents&color=brightgreen&logo=agentskills)](agents/)
[![Instructions](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Fownion%2Fnep-copilot-toolkit%2Fcontents%2Finstructions%3Fref%3Dmain&query=%24.length&label=Instructions&color=brightgreen&logo=agentskills)](instructions/)
[![Prompts](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Fownion%2Fnep-copilot-toolkit%2Fcontents%2Fprompts%3Fref%3Dmain&query=%24.length&label=Prompts&color=brightgreen&logo=agentskills)](prompts/)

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

Install the customizations directly from GitHub with Node.js 18 or later:

```powershell
npx --yes github:ownion/nep-copilot-toolkit install
```

The installer copies `agents`, `prompts`, `skills` and `instructions` to
`~\.copilot`. It replaces files with matching names and leaves other
customizations untouched. Run the command again to update the toolkit.

To install into a different directory:

```powershell
npx --yes github:ownion/nep-copilot-toolkit install --target "C:\path\to\.copilot"
```

## Quick Start

After installation, type `/nep-` in VS Code Chat to see available prompts:

- `/nep-release-ready` - Pre-release validation
- `/nep-conventions-help` - Quick reference for naming rules

For more details, see `/nep-index.md` in the `prompts/` folder.
