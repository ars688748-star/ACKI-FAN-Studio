import { describe, expect, it } from "vitest";

import { ProjectIntelligenceBuilder } from "../ProjectIntelligenceBuilder.js";

describe(
    "Optimized Project Intelligence production",
    () => {

        it(
            "uses the optimized intelligence structure scanner",
            async () => {

                const engine =
                    new ProjectIntelligenceBuilder()
                        .build();

                const report =
                    await engine.analyze(
                        process.cwd()
                    );

                expect(
                    report.summary.overallScore
                ).toBe(98);

                expect(
                    report.summary.technologies
                ).toBe(2);

                expect(
                    report.summary.dependencies
                ).toBe(11);

                expect(
                    report.summary.risks
                ).toBe(1);

                expect(
                    report.summary.architecture
                ).toBe("Monorepo");

                expect(
                    report.technologies
                        .some(
                            technology =>
                                technology.name ===
                                "TypeScript"
                        )
                ).toBe(true);

                expect(
                    report.technologies
                        .some(
                            technology =>
                                technology.name ===
                                "Node.js"
                        )
                ).toBe(true);

                expect(
                    report.architecture.hasTests
                ).toBe(true);

                expect(
                    report.architecture.hasLint
                ).toBe(true);

            }
        );

    }
);
