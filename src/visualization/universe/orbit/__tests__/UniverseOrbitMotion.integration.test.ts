import { describe, expect, test } from "vitest";

import { UniverseOrbitRuntime } from "../UniverseOrbitRuntime.js";

describe(
    "Universe Orbit Motion",
    () => {

        test(
            "changes position across sequential updates",
            () => {

                const runtime =
                    new UniverseOrbitRuntime();

                const object = {

                    id:
                        "motion-test",

                    name:
                        "Motion Test",

                    type:
                        "planet",

                    importance:
                        1,

                    health:
                        "healthy",

                    position: {

                        x:
                            0,

                        y:
                            0,

                        z:
                            0

                    },

                    orbit: {

                        radius:
                            100,

                        angle:
                            0,

                        inclination:
                            0,

                        ascendingNode:
                            0,

                        eccentricity:
                            0

                    }

                } as any;

                const first =
                    runtime.update(
                        object,
                        0.1
                    );

                const second =
                    runtime.update(
                        {
                            ...object,
                            position:
                                first
                        },
                        0.1
                    );

                expect(
                    second.x !== first.x ||
                    second.y !== first.y ||
                    second.z !== first.z
                ).toBe(true);

            }
        );

    }
);
