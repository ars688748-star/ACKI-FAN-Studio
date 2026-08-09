import type { ArchitectureViolation } from "../../architecture/model/ArchitectureViolation.js";
import { ArchitectureViolationAdapter } from "../../engine/adapters/ArchitectureViolationAdapter.js";

export class ArchitectureRecommendationService {

private readonly adapter =
new ArchitectureViolationAdapter();


public create(
violations: readonly ArchitectureViolation[]
): string[] {

    const issues =
        this.adapter.convert(
            violations
        );


    const groups =
        new Map<
            string,
            {
                count: number;
                sources: Set<string>;
            }
        >();


    for (const issue of issues) {

        const key =
            `${issue.title}: ${issue.description}`;


        const group =
            groups.get(key) ??
            {
                count: 0,
                sources: new Set<string>()
            };


        group.count++;


        if (issue.source) {

            group.sources.add(
                issue.source
            );

        }


        groups.set(
            key,
            group
        );

    }


    return Array.from(
        groups.entries()
    ).map(
        ([message, data]) => {

            const files =
                Array.from(
                    data.sources
                );


            const suffix =
                data.count > 1
                    ? ` (x${data.count})`
                    : "";


            if (files.length === 0) {

                return message + suffix;

            }


            return (
                message +
                suffix +
                " | Files: " +
                files.join(", ")
            );

        }
    );

}

}



