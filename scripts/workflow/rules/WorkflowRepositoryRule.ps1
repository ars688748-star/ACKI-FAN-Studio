Set-StrictMode -Version Latest

$registration = [WorkflowRuleRegistration]::new()
$registration.Name = "Repository"
$registration.Function = "Invoke-WorkflowRepositoryRule"
$registration.Category = "Repository"
$registration.Priority = "HIGH"

Register-WorkflowRule $registration

function Invoke-WorkflowRepositoryRule {

    $gitStatus = Get-GitStatus

    $classification =
        Get-RepositoryChangeClassification `
            -GitStatus $gitStatus

    if (
        $classification.DeveloperCount -eq 0 -and
        $classification.UnknownCount -eq 0
    ) {

        $result = New-WorkflowRuleResult `
            -Rule "Repository" `
            -Status "HEALTHY" `
            -Decision "Continue Workflow" `
            -Priority "LOW"

        if ($classification.WorkflowCount -gt 0) {

            $result.Warnings += (
                "Repository contains workflow-generated changes: " +
                $classification.WorkflowCount
            )

            $result.Recommendations += (
                "Workflow-generated repository artifacts are eligible " +
                "for system handling."
            )
        }

        return $result
    }

    $result = New-WorkflowRuleResult `
        -Rule "Repository" `
        -Status "WARNING" `
        -Decision "Review Repository" `
        -Priority "HIGH"

    if ($classification.DeveloperCount -gt 0) {

        $result.Warnings += (
            "Repository contains developer changes: " +
            $classification.DeveloperCount
        )

    }

    if ($classification.UnknownCount -gt 0) {

        $result.Warnings += (
            "Repository contains unknown changes: " +
            $classification.UnknownCount
        )

    }

    $result.Recommendations += `
        "Review repository changes before continuing."

    return $result
}
