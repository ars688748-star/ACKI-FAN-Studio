import type { AnalysisReport } from "../../../../engine/AnalysisReport.js";
import type { AnalysisIssue } from "../../../../engine/AnalysisIssue.js";

import type {
    UniverseIntelligenceSource
} from "./UniverseIntelligenceBridge.js";

export class AnalysisUniverseAdapter {

    public collect(
        report: AnalysisReport
    ): UniverseIntelligenceSource[] {

        return report.issues.map(
            issue => this.createSource(issue)
        );

    }

    private createSource(
        issue: AnalysisIssue
    ): UniverseIntelligenceSource {

        const severity =
            this.mapSeverity(
                issue.severity
            );

        const parentId =
            this.resolveParent(
                issue
            );

        return {

            id:
                `issue-${issue.id}`,

            name:
                issue.title,

            type:
                "comet",

            role:
                "technical-debt",

            parentId,

            score:
                this.scoreForSeverity(
                    severity
                ),

            severity,

            orbitRadius:
                this.orbitForSeverity(
                    severity
                ),

            orbitAngle:
                this.angleForIssue(
                    issue.id
                )

        };

    }

    private mapSeverity(
        severity: AnalysisIssue["severity"]
    ): UniverseIntelligenceSource["severity"] {

        switch (severity) {

            case "info":
                return "low";

            case "warning":
                return "medium";

            case "error":
                return "high";

        }

    }

    private scoreForSeverity(
        severity:
            UniverseIntelligenceSource["severity"]
    ): number {

        switch (severity) {

            case "low":
                return 25;

            case "medium":
                return 50;

            case "high":
                return 75;

            case "critical":
                return 100;

            default:
                return 25;

        }

    }

    private orbitForSeverity(
        severity:
            UniverseIntelligenceSource["severity"]
    ): number {

        switch (severity) {

            case "low":
                return 95;

            case "medium":
                return 110;

            case "high":
                return 125;

            case "critical":
                return 140;

            default:
                return 110;

        }

    }

    private angleForIssue(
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
        issue: AnalysisIssue
    ): string {

        const value =
            `${issue.source ?? ""} ${issue.target ?? ""}`
                .toLowerCase();

        if (
            value.includes("/brain") ||
            value.includes("\\brain") ||
            value.includes("brain")
        ) {
            return "brain";
        }

        if (
            value.includes("/runtime") ||
            value.includes("\\runtime") ||
            value.includes("runtime")
        ) {
            return "runtime";
        }

        if (
            value.includes("/intelligence") ||
            value.includes("\\intelligence") ||
            value.includes("intelligence")
        ) {
            return "intelligence";
        }

        if (
            value.includes("/workspace") ||
            value.includes("\\workspace") ||
            value.includes("workspace")
        ) {
            return "workspace";
        }

        return "ackios-core";

    }

}