import type { ArchitectureViolation } from "../../../architecture/model/ArchitectureViolation.js";
import type { ArchitectureFixProvider } from "../ArchitectureFixProvider.js";
import type { ArchitectureFixSuggestion } from "../ArchitectureFixSuggestion.js";


export class CoreBoundaryFixProvider
implements ArchitectureFixProvider {


public supports(
    violation:
        ArchitectureViolation
):
    boolean {

    return (
        violation.rule ===
        "CoreBoundaryRule"
    );

}



public create(
    violations:
        readonly ArchitectureViolation[]
):
    ArchitectureFixSuggestion {


    return {

        rule:
            "CoreBoundaryRule",


        problem:
            "Direct dependency on private core detected.",


        impact:
            "High coupling between internal modules.",


        affectedFiles:
            violations.map(
                violation =>
                    violation.source
            ),


        suggestedAction:
            "Create public contract interface and move dependency behind architecture boundary."

    };

}

}
