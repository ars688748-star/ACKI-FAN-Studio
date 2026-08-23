import { describe, expect, test } from "vitest";

import { UniverseRuntimeKernel } from "../UniverseRuntimeKernel.js";

import { UniverseSceneRuntime } from "../../scene/UniverseSceneRuntime.js";

import { UniverseControllerFactory } from "../../controller/UniverseControllerFactory.js";

describe(
    "UniverseRuntimeKernel Motion",
    () => {

        test(
            "propagates simulated Universe state across sequential frames",
            () => {

                const controller =
                    UniverseControllerFactory.create();

                const scene =
                    new UniverseSceneRuntime(
                        controller
                    );

                const kernel =
                    new UniverseRuntimeKernel(
                        scene
                    );

                const universe =
                    {
                        id:
                            "kernel-motion-universe",

                        name:
                            "Kernel Motion Universe",

                        objects: [

                            {
                                id:
                                    "kernel-motion-object",

                                name:
                                    "Kernel Motion Object",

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
                    kernel.update(
                        universe
                    );

                const firstPosition =
                    first.universe.objects[0].position;

                const second =
                    kernel.update(
                        first.universe
                    );

                const secondPosition =
                    second.universe.objects[0].position;

                expect(
                    second.universe
                ).not.toBe(
                    first.universe
                );

                expect(
                    secondPosition.x !== firstPosition.x ||
                    secondPosition.y !== firstPosition.y ||
                    secondPosition.z !== firstPosition.z
                ).toBe(true);

            }
        );

    }
);
