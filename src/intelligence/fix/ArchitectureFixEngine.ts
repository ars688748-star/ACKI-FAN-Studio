import type { ArchitectureViolation } from "../../architecture/model/ArchitectureViolation.js";
import type { ArchitectureFixProvider } from "./ArchitectureFixProvider.js";
import type { ArchitectureFixSuggestion } from "./ArchitectureFixSuggestion.js";


export class ArchitectureFixEngine {


public constructor(
    private readonly providers:
        ArchitectureFixProvider[]
){}



public create(
    violations:
        readonly ArchitectureViolation[]
):
    ArchitectureFixSuggestion[] {


    const result:
        ArchitectureFixSuggestion[] = [];


    for (const violation of violations) {


        const provider =
            this.providers.find(
                item =>
                    item.supports(
                        violation
                    )
            );


        if (!provider) {

            continue;

        }


        const existing =
            result.find(
                item =>
                    item.rule ===
                    violation.rule
            );


        if (existing) {

            continue;

        }


        result.push(
            provider.create(
                violations.filter(
                    item =>
                        item.rule ===
                        violation.rule
                )
            )
        );

    }


    return result;

}

}
