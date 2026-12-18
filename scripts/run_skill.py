#!/usr/bin/env python3
"""Python runner and input validator for sal-sales-comp-commission-accelerators."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "363",
  "slug": "sal-sales-comp-commission-accelerators",
  "title": "Designing Fair Sales Quotas, Accelerators, and Clawback Rules",
  "description": "Designs transparent B2B sales compensation plans balancing realistic quotas, OTE ratios, multi-tier accelerators, multi-year spiffs, and fair clawback protections.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Role & OTE Benchmarks",
      "detail": "Base-to-variable split (e.g., 50/50 for AE, 70/30 for SDR) and total OTE."
    },
    {
      "field": "Unit Economics & CAC Targets",
      "detail": "Target ACV, gross margin, and acceptable sales comp % of new ARR."
    },
    {
      "field": "Historical Attainment Distribution",
      "detail": "Prior-year quota attainment spread across the team and ramp-up timelines."
    },
    {
      "field": "Retention & Billing Terms",
      "detail": "Average payment terms, early churn window, and multi-year contract policies."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Set Sustainable Quota-to-OTE Ratios",
      "actions": [
        "Calibrate annual AE quota at 4x-5x OTE (adjusted for deal size, inbound support, and gross margin).",
        "Target a distribution where 60-70% of fully ramped reps achieve >= 100% quota."
      ]
    },
    {
      "stepTitle": "Design Clear Base/Variable Splits and Ramp Rules",
      "actions": [
        "Define standard splits (e.g., 50/50 for Hunters, 60/40 for Farmers, 70/30 for SDRs).",
        "Establish a 3-to-6-month ramp quota schedule with recoverable or non-recoverable draw rules clearly stated."
      ]
    },
    {
      "stepTitle": "Build Uncapped Accelerator Tiers and Guardrails",
      "actions": [
        "Set linear 1.0x commission up to 100% quota, then step up accelerators (e.g., 1.5x from 100-125%, 2.0x above 125%).",
        "Add a discount guardrail or margin modifier so heavily discounted deals earn reduced commission credit."
      ]
    },
    {
      "stepTitle": "Define Credit, Payout Timing, and Clawback Rules",
      "actions": [
        "Pay 50% on signature/booking and 50% on cash collection (or 100% on cash collected) to align with finance.",
        "Include a 90-to-180-day clawback window for customer default, non-payment, or early cancellation."
      ]
    },
    {
      "stepTitle": "Model Edge Cases and Publish Plain-English Plan Docs",
      "actions": [
        "Stress-test the plan against 0%, 50%, 100%, 150%, and 250% attainment scenarios before rollout.",
        "Deliver a signed, jargon-free plan document with worked payout examples to every rep."
      ]
    }
  ],
  "rules": [
    "Quota-to-OTE Ratio: Typically 4.0x-5.0x OTE for mid-market/enterprise SaaS AEs.",
    "Base Commission Rate = Variable Pay / Annual Quota (e.g., $100k variable / $500k quota = 20% base rate).",
    "Clawback Trigger: Commission is clawed back pro-rata if customer fails to pay first invoice or churns within 90 days."
  ],
  "pitfalls": [
    "Capping commissions, which causes top performers to stop selling in November and sandbag deals into January.",
    "Paying 100% commission on multi-year unpaid contracts that later default or churn in Month 2.",
    "Adding 5+ competing KPIs (calls, demos, ARR, multi-year, services) that dilute focus and confuse reps."
  ],
  "checklist": [
    "Compensation plan model tested across 50%-250% attainment scenarios.",
    "Role-specific OTE, quota, ramp schedule, and accelerator tier table.",
    "Written credit-splitting, payout timing, and 90-day clawback policy.",
    "Signed rep plan document with worked commission calculation examples."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
