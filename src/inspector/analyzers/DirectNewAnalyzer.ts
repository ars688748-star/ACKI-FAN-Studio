import type { SourceFile } from "../../architecture/source/SourceFile.js";

import { ArchitectureInspectionResult } from "../models/ArchitectureInspectionResult.js";
import { AllowedNewTypes } from "../models/AllowedNewTypes.js";
import { ServiceTypes } from "../models/ServiceTypes.js";

export class DirectNewAnalyzer {

    public async analyze(
        sources: readonly SourceFile[],
        result: ArchitectureInspectionResult
    ): Promise<void> {

        let infrastructure = 0;
        let services = 0;
        const violations = 0;

        for (const source of sources) {

            const matches =
                source.content.match(
                    /\bnew\s+([A-Z][A-Za-z0-9_]*)/g
                );

            if (!matches) {
                continue;
            }

            for (const match of matches) {

                const type =
                    match.replace(
                        /^new\s+/,
                        ""
                    );

                if (AllowedNewTypes.has(type)) {
                    continue;
                }

                if (ServiceTypes.has(type)) {
                    services++;
                    continue;
                }

                infrastructure++;

            }

        }

        result.directNews =
            infrastructure +
            services +
            violations;

        result.infrastructureNews =
            infrastructure;

        result.serviceNews =
            services;

        result.violationNews =
            violations;

        result.recommendations.push(
            "Direct object classification completed."
        );

    }

}
