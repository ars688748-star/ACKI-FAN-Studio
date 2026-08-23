import { describe, expect, test } from "vitest";

import { AnalysisUniverseAdapter } from "../AnalysisUniverseAdapter.js";

import type { AnalysisReport } from "../../../../engine/AnalysisReport.js";

describe(
    "AnalysisUniverseAdapter",
    () => {

        test(
            "converts analysis issues into technical debt comets",
            () => {

                const report =
                    {
                        score: 80,
                        categoryScores: {},
                        issues: [
                            {
                                id: "dependencies.missing",
                                category: "dependencies",
                                severity: "warning",
                                title: "Missing dependency configuration",
                                description: "Dependency configuration is incomplete.",
                                source: "src/runtime/index.ts",
                                target: "src/runtime"
                            }
                        ],
                        recommendations: [],
                        recommendationGroups: [],
                        statistics: {
                            issues: 1,
                            recommendations: 0,
                            groups: 0,
                            errors: 0,
                            warnings: 1,
                            infos: 0
                        },
                        summary: "1 warning"
                    } satisfies AnalysisReport;

                const adapter =
                    new AnalysisUniverseAdapter();

                const sources =
                    adapter.collect(report);

                expect(sources).toHaveLength(1);
                expect(sources[0].type).toBe("comet");
                expect(sources[0].role).toBe("technical-debt");
                expect(sources[0].severity).toBe("medium");
                expect(sources[0].parentId).toBe("runtime");
                expect(sources[0].orbitRadius).toBeDefined();
                expect(sources[0].orbitAngle).toBeDefined();

            }
        );

    }
);