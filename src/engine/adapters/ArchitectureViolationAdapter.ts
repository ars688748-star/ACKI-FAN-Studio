import type { ArchitectureViolation } from "../../architecture/model/ArchitectureViolation.js";
import type { AnalysisIssue } from "../AnalysisIssue.js";

export class ArchitectureViolationAdapter {

public convert(
violations: readonly ArchitectureViolation[]
): AnalysisIssue[] {

return violations.map(
    violation => ({

        id:
            `architecture.${violation.rule}`,

        category:
            "architecture",

        severity:
            "error",

        title:
            violation.rule,

        description:
            violation.message,

        source:
            violation.source,

        target:
            violation.target

    })
);

}

}
