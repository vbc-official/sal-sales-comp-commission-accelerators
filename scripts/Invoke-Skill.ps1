<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-sales-comp-commission-accelerators.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-sales-comp-commission-accelerators'
)

$ErrorActionPreference = 'Stop'
$SkillId = '363'
$SkillSlug = 'sal-sales-comp-commission-accelerators'
$RepoUrl = 'https://github.com/vbc-official/sal-sales-comp-commission-accelerators.git'

$RequiredInputs = @(
    @{ Field = 'Role & OTE Benchmarks'; Detail = 'Base-to-variable split (e.g., 50/50 for AE, 70/30 for SDR) and total OTE.' },
    @{ Field = 'Unit Economics & CAC Targets'; Detail = 'Target ACV, gross margin, and acceptable sales comp % of new ARR.' },
    @{ Field = 'Historical Attainment Distribution'; Detail = 'Prior-year quota attainment spread across the team and ramp-up timelines.' },
    @{ Field = 'Retention & Billing Terms'; Detail = 'Average payment terms, early churn window, and multi-year contract policies.' }
)
$Checklist = @(
    'Compensation plan model tested across 50%-250% attainment scenarios.',
    'Role-specific OTE, quota, ramp schedule, and accelerator tier table.',
    'Written credit-splitting, payout timing, and 90-day clawback policy.',
    'Signed rep plan document with worked commission calculation examples.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Designing Fair Sales Quotas, Accelerators, and Clawback Rules'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
