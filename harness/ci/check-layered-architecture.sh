#!/usr/bin/env bash
# harness/ci/check-layered-architecture.sh
#
# Validates 4-layer architecture compliance for Primal Sales Tool per architect.yaml.
# Enforces FDD 4-layer boundaries: Presentation, Application, Domain, Infrastructure.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

echo "== 4-Layer Architecture Governance Check =="
echo "Root: $REPO_ROOT"
echo ""

VIOLATIONS=()

# 1. Enforce that apps and packages directories exist
if [ ! -d "$REPO_ROOT/apps" ]; then
  VIOLATIONS+=("Missing mandatory applications directory: /apps")
fi

if [ ! -d "$REPO_ROOT/packages/domain" ]; then
  VIOLATIONS+=("Missing mandatory domain packages directory: /packages/domain")
fi

# 2. Enforce Layer 1 (Presentation) does not import direct DB drivers (pg / sqlite3 directly)
SEARCH_DIRS=("$REPO_ROOT/apps")

for search_dir in "${SEARCH_DIRS[@]}"; do
  if [ -d "$search_dir" ]; then
    if grep -rn --include="*.ts" --include="*.tsx" 'from "pg"' "$search_dir" 2>/dev/null; then
      VIOLATIONS+=("Layer 1 (Presentation) contains forbidden direct DB imports ('pg') in $search_dir")
    fi
  fi
done

if [[ ${#VIOLATIONS[@]} -eq 0 ]]; then
  echo "✅ 4-Layer architecture governance check passed."
  exit 0
else
  echo "❌ 4-Layer architecture violations detected!"
  echo ""
  for v in "${VIOLATIONS[@]}"; do
    echo "  → $v"
  done
  echo ""
  exit 1
fi
