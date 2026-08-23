import { describe, expect, test } from "vitest";

import { UniverseControllerFactory } from "../UniverseControllerFactory.js";

describe(
    "UniverseController Motion",
    () => {

        test(
            "propagates changed positions across sequential updates",
            () => {

                const controller =
                    UniverseControllerFactory.create();

                const universe =
                    {
                        id:
                            "motion-universe",

                        name:
                            "Motion Universe",

                        objects: [

                            {
                                id:
                                    "motion-object",

                                name:
                                    "Motion Object",

                                type:
                                    "planet",

                                importance:
                                    1,

                                health:
                                    "healthy",

                                position: {
                                    x: 0,
                                    y: 0,
                                    z: 0
                                },

                                orbit: {
                                    radius: 100,
                                    angle: 0,
                                    inclination: 0,
                                    ascendingNode: 0,
                                    eccentricity: 0
                                }
                            }

                        ]

                    } as any;

                const first =
                    controller.update(
                        universe
                    );

                const firstPosition =
                    first.universe.objects[0].position;

                const firstTime =
                    performance.now();

                const second =
                    controller.update(
                        first.universe
                    );

                const secondTime =
                    performance.now();

                console.log(
                    "Motion timing:",
                    secondTime - firstTime
                );

                const secondPosition =
                    second.universe.objects[0].position;

                expect(
                    secondPosition.x !== firstPosition.x ||
                    secondPosition.y !== firstPosition.y ||
                    secondPosition.z !== firstPosition.z
                ).toBe(true);

                expect(
                    controller.getCurrentUniverse()
                ).toBe(
                    second.universe
                );

            }
        );

    }
);
