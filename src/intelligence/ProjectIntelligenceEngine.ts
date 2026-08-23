import { existsSync } from "node:fs";
import { join } from "node:path";

import { ArchitectureAnalyzer } from "./ArchitectureAnalyzer.js";
import { DependencyAnalyzer } from "./DependencyAnalyzer.js";
import { ProjectIntelligenceReport } from "./ProjectIntelligenceReport.js";
import { RiskAnalyzer } from "./RiskAnalyzer.js";
import type { IStructureScanner } from "./IStructureScanner.js";
import { TechnologyDetector } from "./TechnologyDetector.js";
import { JsonService } from "../services/JsonService.js";

export class ProjectIntelligenceEngine {

    constructor(
        private readonly technologyDetector: TechnologyDetector,
        private readonly architectureAnalyzer: ArchitectureAnalyzer,
        private readonly dependencyAnalyzer: DependencyAnalyzer,
        private readonly riskAnalyzer: RiskAnalyzer,
        private readonly scanner: IStructureScanner,
        private readonly jsonService: JsonService
    ) {}

    async analyze(
        workspace: string
    ): Promise<ProjectIntelligenceReport> {

        const structure =
            this.scanner.scan(
                workspace
            );

        const packageJsonPath =
            join(
                workspace,
                "package.json"
            );

        const packageJson =
            existsSync(packageJsonPath)
                ? this.jsonService.read<Record<string, unknown>>(
                    packageJsonPath
                )
                : {};

        const technologies =
            this.technologyDetector.detect(
                packageJson,
                structure.files
            );

        const architecture =
            this.architectureAnalyzer.analyzeStructure(
                structure
            );

        const dependencies =
            this.dependencyAnalyzer.analyze(
                workspace
            );

        const risks =
            this.riskAnalyzer.analyze(
                architecture
            );

        const summary = {

            overallScore:
                Math.max(
                    0,
                    Math.round(
                        (
                            architecture.score +
                            risks.score
                        ) / 2
                    )
                ),

            technologies:
                technologies.length,

            dependencies:
                dependencies.total,

            risks:
                risks.risks.length,

            architecture:
                architecture.architecture

        };

        return {

            project: {
                id:
                    typeof packageJson.name === "string"
                            ? packageJson.name
                                .trim()
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")
                                .replace(/^-+|-+$/g, "")
                            : workspace
                                .split(/[\\/]/)
                                .filter(Boolean)
                                .pop()
                                ?.toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")
                                .replace(/^-+|-+$/g, "")
                                ?? "unknown-project",

                name:
                    typeof packageJson.name === "string"
                        ? packageJson.name
                        : workspace.split(/[\\/]/).filter(Boolean).pop() ?? "Unknown Project",

                version:
                    typeof packageJson.version === "string"
                        ? packageJson.version
                        : "0.0.0",

                root:
                    workspace
            },

            summary,

            technologies,

            architecture,

            dependencies,

            risks

        };

    }

}