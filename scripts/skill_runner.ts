import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
