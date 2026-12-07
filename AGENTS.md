# Copilot instructions

This repository is a toolkit of GitHub Copilot customizations for authoring [NetEye Extension Packs (NEP)](https://github.com/neteye-platform/nep). It contains no application code, build, test or lint tooling: every file is Markdown, a template or a reference document consumed by Copilot.

## Architecture

The repository is installed by copying each top-level folder into `~\.copilot\` (see `README.md`). The pieces work together:

- `agents/nep.agent.md`: the general `nep` custom agent. It holds domain knowledge, hard constraints and model-routing policy.
- `agents/nep-scaffold.agent.md`: Codex model agent for multi-file NEP scaffolding.
- `agents/nep-docs.agent.md`: Haiku model agent for README and ITOA documentation.
- `agents/nep-validate.agent.md`: Haiku model agent for read-only convention audits.
- `skills/nep-scaffold/`, `skills/nep-docs/`, `skills/nep-validate/`: each has a `SKILL.md`, plus `references/` (schemas and guides) and `assets/templates/` (`*.template` files with placeholders) where needed. `nep-validate` is read-only.
- `instructions/nep-conventions.instructions.md`: auto-applied (`applyTo: "nep-*/**"`) conventions for files inside a NEP.

The NEP conventions (layout, `nx-` prefixes, basket numbering `01`-`06`, setup script header and deployment branching, plugin exit codes, `prerequisites.ini` sections) are stated in several places: the instructions file, the agent's Constraints, `nep-validate` checks, and `nep-scaffold` references and templates. When changing a convention, update all of them so they stay consistent.

## Conventions

- Skills must follow the [Agent Skills specification](https://agentskills.io/specification): `name` matches the directory name (lowercase letters, digits, single hyphens, max 64 characters), `description` is at most 1024 characters and states what the skill does and when to use it, and `SKILL.md` stays under 500 lines. Validate with `skills-ref validate skills\<skill-name>` after any skill change (install: see `README.md`; CI in `.github/workflows/validate-skills.yml` pins `skills-ref` to a commit SHA).
- Skill frontmatter uses only spec fields (`name`, `description`, `license`, `metadata`, `compatibility`, `allowed-tools`). Copilot-specific fields (`tools`, `applyTo`) belong only in `agents/` and `instructions/`.
- Keep skill links relative to the skill root and one level deep (`references/...`, `assets/...`). Do not link into other skills with `../`; refer to them by name (for example "the `nep-docs` skill's `references/doc-template-full.md`").
- Skill and agent files use YAML front matter. Keep `description` as a "what + Use when ..." trigger sentence.
- Templates in `skills/nep-scaffold/assets/templates/` are named after their target (`basket-NN-<type>.json.template`, `plugin-check.sh.template`, `setup-script-pre|post.sh.template`, `prerequisites.ini.template`). A new NEP component type needs a template, a reference entry and a matching `nep-validate` check.
- The agent must never modify a NEP's `setup/` directory (the installer tool) and never author Grafana dashboard JSON (it is exported from Grafana).
- Generated NEP READMEs follow `skills/nep-docs/references/doc-template-full.md` (or the target repo's `doc-template/README.md` if present) and the Markdownlint rules in `skills/nep-docs/SKILL.md` (80-column line limit unless the target repo configures otherwise).
- When adding or renaming top-level content, update the Contents table and install commands in `README.md`.
