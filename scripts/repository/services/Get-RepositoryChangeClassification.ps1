Set-StrictMode -Version Latest

function Get-RepositoryChangeClassification {

    param(
        [Parameter(Mandatory = $true)]
        $GitStatus
    )

    $workflowGeneratedPaths = @(
        "scripts/workflow/storage/executions/HISTORY.json",
        "scripts/workflow/storage/executions/HISTORY.backup.json",
        "scripts/workflow/storage/executions/HISTORY.object.backup.json",
        "scripts/workflow/storage/pipelines/PIPELINE_HISTORY.json",
        "scripts/workflow/storage/pipelines/PIPELINE_HISTORY.backup.json"
    )

    $developerChanges = @()
    $workflowChanges = @()
    $unknownChanges = @()

    foreach ($file in @($GitStatus.Files)) {

        $path = $file.Path.Replace('\','/')

        if ($workflowGeneratedPaths -contains $path) {

            $workflowChanges += [PSCustomObject]@{
                Status = $file.Status
                Path = $path
                Origin = "WORKFLOW"
                Reason = "Registered ACKIOS workflow-generated artifact."
            }

            continue
        }

        $developerChanges += [PSCustomObject]@{
            Status = $file.Status
            Path = $path
            Origin = "DEVELOPER"
            Reason = "Change is not a registered workflow-generated artifact."
        }
    }

    return [PSCustomObject]@{
        DeveloperChanges = @($developerChanges)
        WorkflowChanges = @($workflowChanges)
        UnknownChanges = @($unknownChanges)

        DeveloperCount = @($developerChanges).Count
        WorkflowCount = @($workflowChanges).Count
        UnknownCount = @($unknownChanges).Count

        TotalCount = @($GitStatus.Files).Count
    }
}
