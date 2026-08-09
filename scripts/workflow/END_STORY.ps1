Set-StrictMode -Version Latest

$ErrorActionPreference = "Stop"

. "$PSScriptRoot\Workflow.Core.ps1"

Initialize-Workflow

$completedStory = (Get-AckiWorkflowState).CurrentStory

$steps = @()

$steps += Invoke-Step "Build" {
    Invoke-Build -ContinueOnError
} -ContinueOnError

$steps += Invoke-Step "Tests" {
    Invoke-Tests
}

$steps += Invoke-Step "Quality Gate" {

    $health = New-WorkflowHealth

    if (
        $health.QualityGate.Build -ne "PASS" -or
        $health.QualityGate.Tests -ne "PASS" -or
        $health.QualityGate.StoryCatalog -ne "PASS" -or
        $health.QualityGate.Roadmap -ne "PASS"
    ) {
        throw "Quality Gate failed."
    }

    Write-Host "Quality Gate PASSED" -ForegroundColor Green
}

$steps += Invoke-Step "Create Workflow Execution History" {

    $state = Get-AckiWorkflowState
    $health = New-WorkflowHealth
    $recovery = Invoke-WorkflowRecovery

    $record = New-WorkflowExecutionRecord `
        -Branch $state.Branch `
        -Commit $state.Commit `
        -Epic $state.CurrentEpic `
        -Story $completedStory `
        -Build $state.Build `
        -Tests $state.Tests `
        -QualityGate $health.QualityGate `
        -Status "COMPLETED" `
        -RecoveryUsed $recovery.Used `
        -RecoveryAction $recovery.Action `
        -RecoveryResult $recovery.Result

    $duration = [TimeSpan]::Zero

    foreach ($step in $steps) {
        $duration += $step.Duration
    }

    $record | Add-Member `
        -MemberType NoteProperty `
        -Name Duration `
        -Value ([string]$duration) `
        -Force

    Save-WorkflowExecutionRecord $record

    $true
}

$steps += Invoke-Step "Advance Story" {
    Advance-AckiStory | Out-Null
}

$report = New-WorkflowExecutionReport -Steps $steps

$health = New-WorkflowHealth

Show-WorkflowSummary `
    -ExecutionReport $report `
    -Health $health

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host " ACKIOS END STORY" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Story completed."
Write-Host "Run START_CHAT to continue development."





