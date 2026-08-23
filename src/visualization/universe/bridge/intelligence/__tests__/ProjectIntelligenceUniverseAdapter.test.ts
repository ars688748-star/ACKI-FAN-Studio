import { describe, expect, test } from "vitest";

import {
    ProjectIntelligenceUniverseAdapter
} from "../ProjectIntelligenceUniverseAdapter.js";

describe(
    "ProjectIntelligenceUniverseAdapter",
    () => {

        test(
            "maps project intelligence into universe sources",
            () => {

                const adapter =
                    new ProjectIntelligenceUniverseAdapter();

                const report: any = {

                    summary: {
                        overallScore: 90
                    },

                    architecture: {
                        architecture: "Layered",
                        layers: [
                            "Presentation",
                            "Application",
                            "Domain",
                            "Infrastructure"
                        ],
                        hasTests: true,
                        hasLint: true,
                        hasFormatter: true,
                        score: 88,
                        recommendations: []
                    },

                    dependencies: {
                        dependencies: [
                            {
                                name: "typescript",
                                version: "5.0.0",
                                type: "devDependency"
                            },
                            {
                                name: "electron",
                                version: "43.0.0",
                                type: "dependency"
                            }
                        ],
                        total: 2
                    },

                    technologies: [
                        {
                            name: "TypeScript",
                            category: "language",
                            detected: true
                        },
                        {
                            name: "Electron",
                            category: "desktop",
                            detected: true
                        }
                    ],

                    risks: {
                        score: 0,
                        risks: []
                    }

                };

                const sources =
                    adapter.collect(report);

                expect(sources.length)
                    .toBe(4 + 2 + 2);


                const architecture =
                    sources.filter(
                        source =>
                            source.id.startsWith(
                                "architecture-layer-"
                            )
                    );

                expect(architecture.length)
                    .toBe(4);

                expect(
                    architecture.every(
                        source =>
                            source.type === "planet" &&
                            source.parentId === "ackios-core"
                    )
                ).toBe(true);

                const technologies =
                    sources.filter(
                        source =>
                            source.id.startsWith(
                                "technology-"
                            )
                    );

                expect(technologies.length)
                    .toBe(2);

                const dependencies =
                    sources.filter(
                        source =>
                            source.id.startsWith(
                                "dependency-"
                            )
                    );

                expect(dependencies.length)
                    .toBe(2);

                expect(
                    dependencies.every(
                        source =>
                            source.type === "satellite"
                    )
                ).toBe(true);

            }
        );

    }
);
