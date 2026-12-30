#!/usr/bin/env bash
# verify-motion.sh — Verifies that motion map promises are fulfilled.
# Reads docs/motion-map.md and checks that each promised component is imported
# in the declared file. Also checks SmoothScroll is in the layout.
set -euo pipefail

VIOLATIONS=0
MOTION_MAP="docs/motion-map.md"

echo "=== Motion Verification ==="
echo ""

# 1. Check motion-map.md exists
if [ ! -f "$MOTION_MAP" ]; then
  echo "FAIL: $MOTION_MAP not found. Write it after choosing a direction."
  exit 1
fi

# 2. Check SmoothScroll is in a layout file
echo "Checking SmoothScroll in layout..."
LAYOUT_HIT=$(grep -rn --include='*.tsx' --include='*.ts' 'SmoothScroll' app/ 2>/dev/null \
  | grep -i 'layout' || true)
if [ -z "$LAYOUT_HIT" ]; then
  echo "FAIL: SmoothScroll not found in any layout file (app/*layout*)"
  VIOLATIONS=$((VIOLATIONS + 1))
else
  echo "  OK: $(echo "$LAYOUT_HIT" | head -1)"
fi

# 3. Parse motion-map.md table rows and verify imports
# Expected format: | Seccion | Patron | Componente | Archivo |
echo ""
echo "Checking motion map entries..."
ENTRIES=0

while IFS='|' read -r _ seccion patron componente archivo _; do
  # Trim whitespace
  seccion=$(echo "$seccion" | xargs 2>/dev/null || true)
  patron=$(echo "$patron" | xargs 2>/dev/null || true)
  componente=$(echo "$componente" | xargs 2>/dev/null || true)
  archivo=$(echo "$archivo" | xargs 2>/dev/null || true)

  # Skip header, separator, empty rows
  [[ -z "$seccion" ]] && continue
  [[ "$seccion" == "Seccion" || "$seccion" == "Sección" ]] && continue
  [[ "$seccion" == -* ]] && continue

  # Skip static sections
  [[ "$patron" == *"estatica"* || "$patron" == *"estática"* ]] && continue
  [[ "$componente" == "-" || "$componente" == "—" || -z "$componente" ]] && continue

  # Skip if no file specified
  [[ "$archivo" == "-" || "$archivo" == "—" || -z "$archivo" ]] && continue

  ENTRIES=$((ENTRIES + 1))

  # Check file exists
  if [ ! -f "$archivo" ]; then
    echo "FAIL: [$seccion] file '$archivo' does not exist"
    VIOLATIONS=$((VIOLATIONS + 1))
    continue
  fi

  # Check each component is imported (may be comma-separated)
  IFS=',' read -ra COMPONENTS <<< "$componente"
  for comp in "${COMPONENTS[@]}"; do
    comp=$(echo "$comp" | xargs 2>/dev/null || true)
    # Strip parenthetical notes like "Reveal (stagger=0.1)" → "Reveal"
    comp=$(echo "$comp" | sed 's/ *(.*//;s/ *$//')
    [[ -z "$comp" ]] && continue

    if ! grep -q "$comp" "$archivo" 2>/dev/null; then
      echo "FAIL: [$seccion] '$comp' not found in $archivo"
      VIOLATIONS=$((VIOLATIONS + 1))
    else
      echo "  OK: [$seccion] $comp in $archivo"
    fi
  done
done < "$MOTION_MAP"

echo ""
if [ "$ENTRIES" -eq 0 ]; then
  echo "WARN: No motion map entries found. Is the table format correct?"
  echo "Expected: | Seccion | Patron | Componente | Archivo |"
fi

echo ""
if [ "$VIOLATIONS" -gt 0 ]; then
  echo "RESULT: $VIOLATIONS motion violation(s). Fix before committing."
  exit 1
else
  echo "RESULT: All motion checks passed ($ENTRIES entries verified)."
  exit 0
fi
