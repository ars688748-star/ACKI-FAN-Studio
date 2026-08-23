import { describe, expect, test } from "vitest";

import { UniverseFactory } from "../UniverseFactory.js";

describe(
    "UniverseFactory Project Isolation",
    () => {

        test(
            "project universe contains project intelligence without ACKIOS runtime objects",
            () => {

                const factory =
                    new UniverseFactory();

                const projectReport = {
                    project: {
                        id: "project-alpha",
                        name: "project-alpha",
                        version: "1.0.0",
                        root: "C:\\Temp\\project-alpha"
                    },

                    architecture: {
                        score: 90,
                        layers: [
                            "Core",
                            "Runtime"
                        ]
                    },

                    technologies: [
                        {
                            name: "TypeScript"
                        }
                    ],

                    dependencies: {
                        dependencies: [
                            {
                                name: "vitest",
                                version: "4.1.10"
                            }
                        ]
                    },

                    risks: {
                        score: 10,
                        risks: []
                    }
                } as any;


                const universe =
                    factory.create(
                        "project-alpha",
                        "project-alpha",
                        undefined,
                        projectReport
                    );


                expect(
                    universe.id
                ).toBe("project-alpha");


                expect(
                    universe.name
                ).toBe("project-alpha");


                expect(
                    universe.objects.length
                ).toBeGreaterThan(0);


                const names =
                    universe.objects.map(
                        object => object.name
                    );


                expect(
                    names
                ).toContain("Core");


                expect(
                    names
                ).toContain("Runtime");


                expect(
                    names
                ).toContain("TypeScript");


                expect(
                    names
                ).toContain("vitest@4.1.10");


                expect(
                    names
                ).not.toContain(
                    "Brain System"
                );


                expect(
                    names
                ).not.toContain(
                    "Cognitive Runtime"
                );


                expect(
                    names
                ).not.toContain(
                    "Dashboard Runtime"
                );

            }
        );


        test(
            "different projects create different Universe identities",
            () => {

                const factory =
                    new UniverseFactory();


                const projectA =
                    factory.create(
                        "project-a",
                        "project-a"
                    );


                const projectB =
                    factory.create(
                        "project-b",
                        "project-b"
                    );


                expect(
                    projectA.id
                ).toBe("project-a");


                expect(
                    projectB.id
                ).toBe("project-b");


                expect(
                    projectA.id
                ).not.toBe(
                    projectB.id
                );

            }
        );

    }
);
