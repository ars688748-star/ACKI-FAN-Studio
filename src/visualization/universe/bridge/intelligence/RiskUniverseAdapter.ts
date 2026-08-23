import type { ProjectIntelligenceReport } from "../../../../intelligence/ProjectIntelligenceReport.js";
import { RiskLevel } from "../../../../intelligence/risk/RiskLevel.js";

import type {
    UniverseIntelligenceSource
} from "./UniverseIntelligenceBridge.js";

export class RiskUniverseAdapter {

    public collect(
        report: ProjectIntelligenceReport
    ): UniverseIntelligenceSource[] {

        return report.risks.risks.map(
            risk => {

                const severity =
                    this.mapSeverity(
                        risk.level
                    );

                return {

                    id:
                        `risk-${risk.id}`,

                    name:
                        risk.title,

                    type:
                        "comet",

                    role:
                        "technical-debt",

                    parentId:
                        this.resolveParent(
                            risk.id
                        ),

                    score:
                        this.scoreForRisk(
                            risk.level
                        ),

                    severity,

                    orbitRadius:
                        this.orbitForRisk(
                            risk.level
                        ),

                    orbitAngle:
                        this.angleForRisk(
                            risk.id
                        )

                };

            }
        );

    }

    private mapSeverity(
        level: RiskLevel
    ): UniverseIntelligenceSource["severity"] {

        switch (level) {

            case RiskLevel.Low:
                return "low";

            case RiskLevel.Medium:
                return "medium";

            case RiskLevel.High:
                return "high";

            case RiskLevel.Critical:
                return "critical";

        }

    }

    private scoreForRisk(
        level: RiskLevel
    ): number {

        switch (level) {

            case RiskLevel.Low:
                return 25;

            case RiskLevel.Medium:
                return 50;

            case RiskLevel.High:
                return 75;

            case RiskLevel.Critical:
                return 100;

        }

    }

    private orbitForRisk(
        level: RiskLevel
    ): number {

        switch (level) {

            case RiskLevel.Low:
                return 95;

            case RiskLevel.Medium:
                return 110;

            case RiskLevel.High:
                return 125;

            case RiskLevel.Critical:
                return 140;

        }

    }

    private angleForRisk(
        id: string
    ): number {

        let hash = 0;

        for (
            let index = 0;
            index < id.length;
            index++
        ) {

            hash =
                (
                    hash * 31 +
                    id.charCodeAt(index)
                ) >>> 0;

        }

        return (
            hash % 628
        ) / 100;

    }

    private resolveParent(
        id: string
    ): string {

        switch (id) {

            case "tests":
                return "workspace";

            case "lint":
                return "workspace";

            case "formatter":
                return "workspace";

            case "architecture":
                return "ackios-core";

            default:
                return "ackios-core";

        }

    }

}