import { describe, expect, it } from "vitest";

import { RiskLevel } from "../../../../../intelligence/risk/RiskLevel.js";
import { RiskUniverseAdapter } from "../RiskUniverseAdapter.js";

describe("RiskUniverseAdapter", () => {

    it("should convert project risks into comet sources", () => {

        const adapter =
            new RiskUniverseAdapter();

        const sources =
            adapter.collect({

                summary: {
                    overallScore: 40,
                    technologies: 1,
                    dependencies: 10,
                    risks: 2,
                    architecture: "Layered"
                },

                technologies: [],

                architecture: {} as any,

                dependencies: {} as any,

                risks: {

                    score: 35,

                    risks: [

                        {
                            id: "lint",
                            title: "Lint Missing",
                            description:
                                "ESLint configuration was not found.",
                            level: RiskLevel.Medium
                        },

                        {
                            id: "architecture",
                            title: "Weak Architecture",
                            description:
                                "Architecture score is below recommended level.",
                            level: RiskLevel.High
                        }

                    ]

                }

            });

        expect(sources).toHaveLength(2);

        expect(sources[0]).toMatchObject({

            id: "risk-lint",
            name: "Lint Missing",
            type: "comet",
            role: "technical-debt",
            parentId: "workspace",
            severity: "medium"

        });

        expect(sources[1]).toMatchObject({

            id: "risk-architecture",
            name: "Weak Architecture",
            type: "comet",
            role: "technical-debt",
            parentId: "ackios-core",
            severity: "high"

        });

    });

});