# NEP Documentation Template — Full Reference

This document provides section-by-section guidance for writing NEP README.md files. Each section includes the expected format, what to populate, and examples from existing NEPs.

---

## Title Section

```markdown
# \<NEP Display Name>

\<One-paragraph description of what the NEP does and its purpose>
```

**Guidelines:**

- Title is the human-readable NEP name (e.g., "Notification Email", "Network Base")
- Description should explain what the NEP adds to NetEye in 1-2 sentences
- Mention which base NEP it extends if applicable

**Example (nep-notification-email):**

```markdown
# Notification Email

The `nep-notification-email` adds to the Notification Facility provided with `nep-notification-base` the ability to send Notifications using Text Email.
```

---

## Table of Contents

Always include these four sections:

```markdown
## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Packet Contents](#packet-contents)
4. [Usage](#usage)
```

---

## Prerequisites

### Software Version Table

Lists the minimum software versions required.

```markdown
## Prerequisites

This package can be installed on systems running the software described below. Systems with equivalent components are also suitable for installation.

| Software Version | Version |
| --- | ----------- |
| NetEye | 4.44+ |
| nep-common | 0.5.6+ |
| `nep-<dependency>` | X.Y.Z+ |
```

**Data source:** `prerequisites.ini` — `[NetEye]` version and `[NetEyeExtensionPacks]` entries.

> [!NOTE]
> The column header "Software Version" (without second 't') matches the established convention in existing NEPs. Keep this spelling for consistency.

### Required NetEye Modules

```markdown
### Required NetEye Modules

| NetEye Module |
| --- |
| Core |
```

**Data source:** `prerequisites.ini` — `[NetEye]` modules. The value "neteye" maps to "Core" in the docs.

### External Dependencies

```markdown
### External dependencies

This NEP doesn't need any external dependencies other than the ones used by the NEPs reported in [Prerequisites](#prerequisites)
```

Or if there are external dependencies:

```markdown
### External dependencies

- Perl module File::Slurp
- EPEL repository
```

---

## Installation

### Before Installation

```markdown
## Installation

### Before Installation

There is no need to perform any action before installing this NEP
```

Or if pre-install steps exist (check `setup_scripts/pre/`):

```markdown
### Before Installation

Ensure the following prerequisites are met:

- \<manual step 1>
- \<manual step 2>
```

### NEP Installation

Always follows this exact format:

````markdown
### NEP Installation

To setup Package `<nep-name>`, just use the Setup Utility:

```bash
nep-setup install <nep-name>
```

After the installation is complete, you can use objects and configure the NEP.
````

### Finalizing Installation

```markdown
### Finalizing Installation

There is no need to perform any action to complete the installation of this NEP
```

Or if post-install steps are needed:

```markdown
### Finalizing Installation

After installation, complete the following steps:

- \<manual step 1>
- \<manual step 2>
```

---

## Packet Contents

### Overview

```markdown
## Packet Contents

\<Brief description of what the package contains>
```

### Director/Icinga Objects

For NEPs with objects defined in both baskets AND custom_files:

```markdown
### Director/Icinga Objects

The Package contains the following Director Objects.

| Object Type | Object Name | Editable | Containing File |
| --- | --- | --- | --- |
| Director Data List | [NX] My List | No | baskets/import/nep-name-01-datalist.json |
| Director Command | nx-c-my-check | No | baskets/import/nep-name-02-command.json |
| Director Host Template | nx-ht-my-host | No | baskets/import/nep-name-03-host.json |
| Director Service Template | nx-st-my-service | No | baskets/import/nep-name-04-service.json |
| Director Service Set | nx-ss-my-set | No | baskets/import/nep-name-05-serviceset.json |
| Icinga2 Configuration | nx-config-name | Yes | custom_files/neteye_shared_root/... |
```

**Editable column:**

- `No` for objects in `baskets/import/` (overwritten on update)
- `Yes` for objects in `baskets/import_once/` or `custom_files/`

For NEPs with custom Icinga2 configuration files:

```markdown
| Object Type | Object Name | Editable | Containing File |
| --- | --- | --- | --- |
| Icinga2 Notification Template | nx-nt-channel-text-email | Yes | custom_files/neteye_shared_root/icinga2/conf.d/nx-notification-basic-text-email.conf |
```

### Host Templates

```markdown
#### Host Templates

This NEP doesn't provide any Host Template definition
```

Or:

```markdown
#### Host Templates

- `nx-ht-<template-name-1>` — \<description>
- `nx-ht-<template-name-2>` — \<description>
```

### Service Templates

```markdown
#### Service Templates

This NEP doesn't provide any Service Template definition
```

Or list from basket 04.

### Service Sets

```markdown
#### Services Sets

This NEP doesn't provide any Service Set definition
```

Or:

```markdown
#### Services Sets

- `nx-ss-<set-name>`
  - `nx-s-<service-1>`
  - `nx-s-<service-2>`
  - `nx-s-<service-3>`
```

### Commands

```markdown
#### Command

This NEP doesn't provide any Command-related object
```

Or, for NEPs with check commands:

```markdown
#### Commands

| Icinga Command | File Path |
| --- | --- |
| `nx-c-<command-name>` | `/neteye/shared/monitoring/plugins/<plugin>` |
```

Or, for NEPs with notification commands:

```markdown
#### Commands

| Icinga Command | File Path |
| --- | --- |
| nx-c-mail-html-host-notification | /neteye/shared/icinga2/conf/icinga2/scripts/mail-html-notification.pl |
```

### Notifications

```markdown
#### Notification

This NEP doesn't provide any Notification definition
```

### Automation

```markdown
### Automation

This NEP doesn't provide any Automation
```

Or, with full tables:

```markdown
### Automation

Import Sources:

| Name | Type | Linked item |
| ---- | ---- | ----------- |
| `nx-is-<name>` | Fileshipper | file.csv |

Sync Rules:

| Name | Object's type | Update policy | Linked Import source |
| ---- | ------------- | ------------- | -------------------- |
| `nx-sr-<name>` | Host | Merge | `nx-is-<source>` |

Jobs:

| Name | Type | Linked item |
| ---- | ----- | ----------- |
| `<job-name>` | Import | `nx-is-<source>` |
```

### Tornado Rules

```markdown
### Tornado Rules

This NEP doesn't provide any Tornado rules
```

### Dashboard ITOA

```markdown
### Dashboard ITOA

This NEP doesn't provide any ITOA Dashboards
```

Or:

```markdown
### Dashboard ITOA

- \<Dashboard Name> — \<description>
- \<Dashboard Name> — \<description>
```

### Metrics

```markdown
### Metrics

This NEP doesn't generate any Performance Data from its commands
```

Or:

```markdown
### Metrics

| Metric | Unit | Description |
| --- | --- | --- |
| cpu | % | CPU usage percentage |
| memory | bytes | Memory usage |
```

---

## Usage

```markdown
## Usage

\<Description of how to use the NEP after installation>

### Examples

\<Practical examples with command outputs>

#### Using a host template provided by the NEP

\<How to assign the host template to a host in Director>

#### Using a service template provided by the NEP

\<How to assign service templates or service sets>
```

---

## Complete Minimal Example

For a simple NEP that only delivers Director objects:

````markdown
# My NEP Name

Brief description of what this NEP does.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Packet Contents](#packet-contents)
4. [Usage](#usage)

## Prerequisites

| Software Version | Version |
| --- | ----------- |
| NetEye | 4.44+ |
| nep-common | 0.5.6+ |

### Required NetEye Modules

| NetEye Module |
| --- |
| Core |

## Installation

### NEP Installation

To setup Package `nep-my-name`, just use the Setup Utility:

```bash
nep-setup install nep-my-name
```

After the installation is complete, you can use objects and configure the NEP.

## Packet Contents

### Director/Icinga Objects

| Object Type | Object Name | Editable | Containing File |
| --- | --- | --- | --- |
| Director Command | nx-c-my-check | No | baskets/import/nep-my-name-02-command.json |
| Director Service Template | nx-st-my-service | No | baskets/import/nep-my-name-04-service.json |

#### Commands

| Icinga Command | File Path |
| --- | --- |
| nx-c-my-check | /neteye/shared/monitoring/plugins/check_my_thing |

## Usage

Assign the `nx-st-my-service` service template to hosts that need monitoring.
````
