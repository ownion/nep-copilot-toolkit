---
name: "nep-best-practices"
description: "Review NEP for anti-patterns: complexity, dependencies, documentation, performance."
---

# NEP Best Practices Linter

Review a NEP for anti-patterns, code smells, and best practices violations. Identify areas for improvement and get actionable recommendations.

## Code Smell Detection

### Complexity Issues

```text
⚠ Code Smell: Over-Complex Setup Script
File: setup_scripts/pre/02_configure-services.sh
Lines: 150 (should be < 100)
Issue: Multiple concerns mixed in one script
Recommendation: Split into smaller focused scripts

Current:
  00_install.sh → install dependencies
  01_configure.sh → install + configure + validate

Better:
  00_install.sh → install dependencies
  01_configure-core.sh → configure core
  02_configure-services.sh → configure services
  03_validate-setup.sh → validate installation
```

### Tight Coupling

```text
⚠ Code Smell: Implicit Dependency on Plugin Names
File: baskets/import/nep-example-02-command.json
Issue: Command references plugin path, but plugin is external

Problematic:
  "command" : "/usr/lib/nagios/plugins/check_something"

Better:
  Store plugin path in custom_files or doc
  Reference via macro: "$USER1$/nep-example_check_something.sh"
```

### Magic Numbers

```text
⚠ Code Smell: Hardcoded Values
File: plugins/nep-example_check_service.sh
Lines: 15, 23, 42
Issue: Timeout and thresholds hardcoded

Current:
  TIMEOUT=30
  WARNING_THRESHOLD=80
  CRITICAL_THRESHOLD=95

Better:
  Accept as command-line parameters:
  ./check_service.sh -t 30 -w 80 -c 95
```

## Anti-Pattern Detection

### 1. Missing Error Handling

```text
❌ FAIL: Setup Script Without Error Traps
File: setup_scripts/pre/01_install-dependencies.sh

Issue: No error handling, continues on failure
  apt-get install -y package1
  apt-get install -y package2
  if [ $? -ne 0 ]; then echo "Failed"; fi  # too late!

Fix: Use set -e or check immediately
  set -e  # exit on first error
  apt-get install -y package1
  apt-get install -y package2
  echo "Installation complete"
```

### 2. Undocumented Assumptions

```text
⚠ WARN: Undocumented Prerequisites
File: setup_scripts/post/configure.sh
Issue: Assumes /opt/nep-example exists but never creates it

Setup script expects but doesn't create:
  - /opt/nep-example/
  - /etc/nep-example/
  - /var/log/nep-example/

Fix: Create missing directories in pre-install
  mkdir -p /opt/nep-example
  mkdir -p /etc/nep-example
  mkdir -p /var/log/nep-example
```

### 3. No Idempotency

```text
⚠ WARN: Setup Script Not Idempotent
File: setup_scripts/post/register-checks.sh
Issue: Running twice will cause failures

Problem: Adds objects without checking if they exist
  curl -X POST http://localhost:8080/register-check

Fix: Check before adding
  if ! curl -s http://localhost:8080/check/exists; then
    curl -X POST http://localhost:8080/register-check
  fi
```

## Best Practices Review

### 1. Documentation

```text
Rating: 7/10 (Good but needs work)

✓ PASS: README.md exists
✓ PASS: Installation instructions present
✓ PASS: Prerequisites listed
✗ FAIL: No troubleshooting section
✗ FAIL: Setup steps not documented
⚠ WARN: Configuration options not explained

Recommendation: Add "Troubleshooting" and "Configuration" sections to README
Score: Run /nep-custom-readme to generate advanced documentation
```

### 2. Dependency Hygiene

```text
Rating: 9/10 (Excellent)

✓ All dependencies declared in prerequisites.ini
✓ No circular dependencies
✓ Version requirements specified
✓ Minimal dependency on other NEPs

Recommendation: Consider if all dependencies are truly necessary
  Current: nep-common (required)
  Consider: Can you reduce to strictly essential?
```

### 3. Object Naming

```text
Rating: 8/10 (Good)

✓ All objects have nx- prefix
✗ Some names are too generic: "nx-c-check" (unclear what it checks)
✗ Inconsistent naming: "mysql-host" vs "mysql_host"

Recommendation: Use descriptive names
  Instead of: nx-c-check
  Use: nx-c-mysql-replication-status

Rename to be consistent:
  mysql-host → mysql_host (pick one pattern)
```

### 4. Setup Script Quality

```text
Rating: 6/10 (Needs improvement)

✓ All scripts have shebang
✓ All scripts source setup library
✓ Deployment types handled
✗ No progress logging
✗ No error message clarity
✗ No rollback capability

Recommendation:
  1. Add logging: scripts write to /var/log/nep-example/setup.log
  2. Clear error messages (not just exit 1)
  3. Consider rollback for critical operations
```

### 5. Plugin Quality

```text
Rating: 8/10 (Good)

✓ All plugins have proper exit codes
✓ Perfdata output present
✓ Error handling basic
✗ No timeout handling
✗ Hardcoded values in 2 plugins

Recommendation:
  1. Add timeout: timeout 10 my_check.sh
  2. Move hardcoded values to arguments: -w 80 -c 90
```

## Anti-Pattern Score

```text
Anti-Pattern Analysis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Anti-Pattern | Count | Severity | Action |
|--------------|-------|----------|--------|
| Missing error handling | 2 | 🔴 High | Fix now |
| Hardcoded values | 3 | 🟡 Medium | Refactor soon |
| Undocumented assumptions | 2 | 🟡 Medium | Document now |
| Non-idempotent scripts | 1 | 🔴 High | Fix now |
| Poor logging | 2 | 🟡 Medium | Improve soon |
| Tight coupling | 1 | 🟡 Medium | Decouple soon |

Overall Health: 7/10 (Good with areas for improvement)
```

## Improvement Roadmap

### Immediate (P0 - Fix Now)

1. Add error handling to setup_scripts/pre/01_*.sh
2. Make post-install scripts idempotent
3. Document undocumented assumptions

### Short Term (P1 - Next Release)

1. Remove hardcoded values from plugins
2. Add plugin timeout handling
3. Add progress logging to setup scripts

### Medium Term (P2 - Next Quarter)

1. Add troubleshooting section to README
2. Improve object naming clarity
3. Add rollback capability to critical operations

### Long Term (P3 - Future)

1. Create integration tests
2. Add performance benchmarks
3. Create architecture documentation

## Best Practices Checklist

```text
✓ Documentation
  ☑ README.md exists
  ☑ Installation instructions clear
  ☑ Prerequisites documented
  ☑ Troubleshooting guide present
  ☑ Configuration explained

✓ Error Handling
  ☑ All scripts have error traps
  ☑ Exit codes meaningful (0,1,2,3 for plugins)
  ☑ Error messages clear and actionable
  ☑ Logging present

✓ Naming & Organization
  ☑ All objects have nx- prefix
  ☑ Naming is descriptive and consistent
  ☑ Setup scripts well-organized
  ☑ Baskets properly sequenced

✓ Deployment
  ☑ Idempotent scripts
  ☑ Deployment types handled
  ☑ Minimal dependencies
  ☑ Rollback considered

✓ Performance
  ☑ Setup scripts optimized
  ☑ Plugins have timeout
  ☑ Logging doesn't slow down operations
  ☑ No unnecessary loops or sleeps
```

## Get Started

Provide the NEP directory path, and I'll analyze it for anti-patterns and best practices violations.
