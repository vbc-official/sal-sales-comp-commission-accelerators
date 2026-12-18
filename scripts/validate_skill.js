#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
