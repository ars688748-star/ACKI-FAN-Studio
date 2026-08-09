export type IssueSeverity =
    | "info"
    | "warning"
    | "error";

export type IssueCategory =
    | "project"
    | "documentation"
    | "repository"
    | "package"
    | "dependencies"
    | "typescript"
    | "security"
    | "quality"
| "architecture";

export interface AnalysisIssue {

    id: string;

    category: IssueCategory;

    severity: IssueSeverity;

    title: string;

    description: string;

source?: string;

target?: string;

}



