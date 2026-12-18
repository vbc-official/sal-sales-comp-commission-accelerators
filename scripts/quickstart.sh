#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="363"
SKILL_SLUG="sal-sales-comp-commission-accelerators"
REPO_URL="https://github.com/vbc-official/sal-sales-comp-commission-accelerators.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Role & OTE Benchmarks" "Base-to-variable split (e.g., 50/50 for AE, 70/30 for SDR) and total OTE."
  printf '  - %s: %s\n' "Unit Economics & CAC Targets" "Target ACV, gross margin, and acceptable sales comp % of new ARR."
  printf '  - %s: %s\n' "Historical Attainment Distribution" "Prior-year quota attainment spread across the team and ramp-up timelines."
  printf '  - %s: %s\n' "Retention & Billing Terms" "Average payment terms, early churn window, and multi-year contract policies."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Compensation plan model tested across 50%-250% attainment scenarios."
  printf '%s\n' "2. [ ] Role-specific OTE, quota, ramp schedule, and accelerator tier table."
  printf '%s\n' "3. [ ] Written credit-splitting, payout timing, and 90-day clawback policy."
  printf '%s\n' "4. [ ] Signed rep plan document with worked commission calculation examples."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
