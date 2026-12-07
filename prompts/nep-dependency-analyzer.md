---
name: "nep-dependency-analyzer"
description: "Analyze NEP and show dependency tree, circular deps, version requirements, object refs."
---

# NEP Dependency Analyzer

Analyze a NEP and show:

- Dependencies declared in `prerequisites.ini`
- Potential circular or conflicting dependencies
- Minimum NetEye version requirements
- Cross-NEP object references in baskets

## Analysis Output

### 1. Direct Dependencies

```text
Dependencies:
  ├── nep-common (>=0.0.1)
  ├── nep-database-mysql (>=1.0.0)
  └── nep-network-dns (>=2.0.0)
```

### 2. Dependency Chain (Transitive)

```text
Dependency Chain (what else must be installed):
  nep-database-mysql depends on:
    └── nep-common
  nep-network-dns depends on:
    └── nep-common
```

### 3. Circular Dependency Detection

```text
⚠ WARNING: Circular dependency detected
  nep-a → nep-b → nep-a
```

### 4. Version Requirements

```text
NetEye Version: >=4.44
Minimum versions by dependency:
  nep-common: >=0.0.1 (provided by nep-common)
  nep-database-mysql: >=1.0.0 (not provided)
  nep-network-dns: >=2.0.0 (OK)
```

### 5. Cross-NEP Object References

```text
Objects referenced from other NEPs:
  nx-c-mysql-check → depends on nep-database-mysql
  nx-ht-host-mysql → depends on nep-database-mysql
  nx-st-mysql-service → depends on nep-database-mysql
```

### 6. Missing Dependencies

```text
⚠ WARNING: Potential missing dependencies
  Referenced object 'nx-ht-web-host' not in prerequisites
  (may come from undeclared NEP)
```

## Dependency Health Checks

| Check | Status | Detail |
| ------- | -------- | -------- |
| All dependencies declared | ✓/✗ | Are all required NEPs listed? |
| No circular dependencies | ✓/✗ | Would installation order be impossible? |
| Version requirements met | ✓/✗ | Do dependency versions match? |
| NetEye version compatible | ✓/✗ | Is minimum version viable? |
| All referenced objects exist | ✓/✗ | Do external objects come from deps? |

## Use Cases

1. **Before adding a new NEP as dependency**: Check if it's already a transitive dependency
2. **When refactoring**: Identify tight coupling and opportunities to reduce dependencies
3. **When upgrading NetEye**: Verify all NEP versions are compatible
4. **Code review**: Confirm dependency declarations match actual usage

## Get Started

Provide the NEP directory path, and I'll analyze its dependency tree.

---
**Related skills:** [`/nep-validate`](../skills/nep-validate/SKILL.md)
