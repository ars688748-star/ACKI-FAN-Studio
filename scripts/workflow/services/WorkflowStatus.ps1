function Get-GitSummary {

    $status = Get-GitStatus

    $classification =
        Get-RepositoryChangeClassification `
            -GitStatus $status

    $tracked =
        @(
            $status.Files |
            Where-Object {
                $_.Status -ne "??"
            }
        )

    $untracked =
        @(
            $status.Files |
            Where-Object {
                $_.Status -eq "??"
            }
        )

    $developerChanges =
        @($classification.DeveloperChanges)

    $workflowChanges =
        @($classification.WorkflowChanges)

    $unknownChanges =
        @($classification.UnknownChanges)

    $gitClean =
        (
            $tracked.Count -eq 0 -and
            $untracked.Count -eq 0
        )

    $repositoryReviewRequired =
        (
            $developerChanges.Count -gt 0 -or
            $unknownChanges.Count -gt 0
        )

    $systemChangesOnly =
        (
            $workflowChanges.Count -gt 0 -and
            $developerChanges.Count -eq 0 -and
            $unknownChanges.Count -eq 0
        )

    [PSCustomObject]@{

        Branch = (git branch --show-current).Trim()

        Commit = (git rev-parse --short HEAD).Trim()

        TrackedChanges = $tracked.Count

        UntrackedFiles = $untracked.Count

        DeveloperChanges = $developerChanges.Count

        WorkflowChanges = $workflowChanges.Count

        UnknownChanges = $unknownChanges.Count

        DeveloperChangeFiles = $developerChanges

        WorkflowChangeFiles = $workflowChanges

        UnknownChangeFiles = $unknownChanges

        GitClean = $gitClean

        Clean = $gitClean

        SystemChangesOnly = $systemChangesOnly

        RepositoryReviewRequired = $repositoryReviewRequired

        ReadyToRelease = (
            $gitClean -and
            -not $repositoryReviewRequired
        )

    }
}
