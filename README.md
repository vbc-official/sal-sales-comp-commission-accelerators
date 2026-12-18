# Designing Fair Sales Quotas, Accelerators, and Clawback Rules (Thiết kế định mức doanh số, hệ số thưởng vượt mốc và quy tắc hoàn hoa hồng)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-sales-comp-commission-accelerators` | **License:** MIT

- **EN:** Designs transparent B2B sales compensation plans balancing realistic quotas, OTE ratios, multi-tier accelerators, multi-year spiffs, and fair clawback protections.
- **VI:** **Thiết kế định mức doanh số, hệ số thưởng vượt mốc và quy tắc hoàn hoa hồng** - Xây dựng chính sách đãi ngộ kinh doanh B2B minh bạch, cân bằng giữa chỉ tiêu khả thi, tỷ lệ thu nhập OTE, bậc thưởng gia tốc, thưởng hợp đồng dài hạn và điều khoản clawback công bằng.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Designing Fair Sales Quotas, Accelerators, and Clawback Rules** (**Thiết kế định mức doanh số, hệ số thưởng vượt mốc và quy tắc hoàn hoa hồng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Building annual or semi-annual sales compensation plans for SDRs, AEs, and Account Managers.
- Fixing perverse incentives such as heavy discounting, bad-fit deal closing, or sandbagging across quarters.
- Evaluating quota-to-OTE ratios and accelerator curves before scaling the sales team.

**Sample Prompts (EN / VI):**
- *"Use `sal-sales-comp-commission-accelerators` to execute Designing Fair Sales Quotas, Accelerators, and Clawback Rules for my current project."*
- *"Áp dụng skill `sal-sales-comp-commission-accelerators` (Thiết kế định mức doanh số, hệ số thưởng vượt mốc và quy tắc hoàn hoa hồng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Designing Fair Sales Quotas, Accelerators, and Clawback Rules."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Comp plans drive behavior faster than playbooks; keep the plan simple enough that every rep can calculate their commission in 30 seconds.
- Align payout timing and clawbacks with customer retention and cash collection, not just signed paper.
- Reward over-performance exponentially with uncapped accelerators above 100% quota.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Role & OTE Benchmarks** | Base-to-variable split (e.g., 50/50 for AE, 70/30 for SDR) and total OTE. |
| **Unit Economics & CAC Targets** | Target ACV, gross margin, and acceptable sales comp % of new ARR. |
| **Historical Attainment Distribution** | Prior-year quota attainment spread across the team and ramp-up timelines. |
| **Retention & Billing Terms** | Average payment terms, early churn window, and multi-year contract policies. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Role & OTE Benchmarks": "<Base-to-variable split (e.g., 50/50 for AE, 70/3>",
  "Unit Economics & CAC Targets": "<Target ACV, gross margin, and acceptable sales c>",
  "Historical Attainment Distribution": "<Prior-year quota attainment spread across the te>",
  "Retention & Billing Terms": "<Average payment terms, early churn window, and m>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Set Sustainable Quota-to-OTE Ratios
  - Calibrate annual AE quota at 4x-5x OTE (adjusted for deal size, inbound support, and gross margin).
  - Target a distribution where 60-70% of fully ramped reps achieve >= 100% quota.

### Step 2: Design Clear Base/Variable Splits and Ramp Rules
  - Define standard splits (e.g., 50/50 for Hunters, 60/40 for Farmers, 70/30 for SDRs).
  - Establish a 3-to-6-month ramp quota schedule with recoverable or non-recoverable draw rules clearly stated.

### Step 3: Build Uncapped Accelerator Tiers and Guardrails
  - Set linear 1.0x commission up to 100% quota, then step up accelerators (e.g., 1.5x from 100-125%, 2.0x above 125%).
  - Add a discount guardrail or margin modifier so heavily discounted deals earn reduced commission credit.

### Step 4: Define Credit, Payout Timing, and Clawback Rules
  - Pay 50% on signature/booking and 50% on cash collection (or 100% on cash collected) to align with finance.
  - Include a 90-to-180-day clawback window for customer default, non-payment, or early cancellation.

### Step 5: Model Edge Cases and Publish Plain-English Plan Docs
  - Stress-test the plan against 0%, 50%, 100%, 150%, and 250% attainment scenarios before rollout.
  - Deliver a signed, jargon-free plan document with worked payout examples to every rep.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Quota-to-OTE Ratio: Typically 4.0x-5.0x OTE for mid-market/enterprise SaaS AEs.
- Base Commission Rate = Variable Pay / Annual Quota (e.g., $100k variable / $500k quota = 20% base rate).
- Clawback Trigger: Commission is clawed back pro-rata if customer fails to pay first invoice or churns within 90 days.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Capping commissions, which causes top performers to stop selling in November and sandbag deals into January.
- [!] Paying 100% commission on multi-year unpaid contracts that later default or churn in Month 2.
- [!] Adding 5+ competing KPIs (calls, demos, ARR, multi-year, services) that dilute focus and confuse reps.

### Verification Checklist
- [ ] Compensation plan model tested across 50%-250% attainment scenarios.
- [ ] Role-specific OTE, quota, ramp schedule, and accelerator tier table.
- [ ] Written credit-splitting, payout timing, and 90-day clawback policy.
- [ ] Signed rep plan document with worked commission calculation examples.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-sales-comp-commission-accelerators.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-sales-comp-commission-accelerators` (Windows) or `~/.gemini/config/plugins/sal-sales-comp-commission-accelerators` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-sales-comp-commission-accelerators/` into `.agents/skills/sal-sales-comp-commission-accelerators` or `.claude/skills/sal-sales-comp-commission-accelerators`.

### Repository Layout / Cấu trúc tệp
```text
sal-sales-comp-commission-accelerators/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-sales-comp-commission-accelerators/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
