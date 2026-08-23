import { describe, expect, test } from "vitest";

import { UniverseLiveRuntime } from "../UniverseLiveRuntime.js";

import { UniverseSimulationRuntime } from "../../simulation/UniverseSimulationRuntime.js";

import { UniverseRuntime } from "../../runtime/UniverseRuntime.js";

import { UniverseRenderer } from "../../renderer/UniverseRenderer.js";

import { PlanetHealthVisualizer } from "../../visual/PlanetHealthVisualizer.js";

import { PlanetPulseAnimation } from "../../animation/PlanetPulseAnimation.js";

import { UniverseCameraController } from "../../camera/UniverseCameraController.js";

import type { Universe } from "../../model/Universe.js";


describe(
    "UniverseLiveRuntime",
    () => {

        test(
            "processes event against current universe",
            () => {

                const runtime =
                    new UniverseRuntime(

                        new PlanetHealthVisualizer(),

                        new PlanetPulseAnimation(),

                        new UniverseCameraController()

                    );


                const simulation =
                    new UniverseSimulationRuntime(

                        runtime,

                        new UniverseRenderer()

                    );


                const live =
                    new UniverseLiveRuntime(

                        simulation

                    );


                const universe: Universe = {

                    id: "universe-1",

                    name: "ACKIOS",

                    createdAt: new Date(),

                    objects: [

                        {

                            id: "memory-engine",

                            name: "Memory Engine",

                            type: "planet",

                            importance: 1,

                            health: "healthy",

                            position: {

                                x: 0,

                                y: 0,

                                z: 0

                            }

                        }

                    ]

                };


                const event = {

                    id: "event-1",

                    type: "planet-alert" as const,

                    targetId: "memory-engine",

                    message: "architecture failure",

                    createdAt: new Date(),

                    health: "critical" as const,

                    source: "architecture-analyzer"

                };


                const updated =
                    live.processEvent(

                        event,

                        universe

                    );


                expect(

                    updated.objects[0].health

                ).toBe(

                    "critical"

                );


                expect(

                    universe.objects[0].health

                ).toBe(

                    "healthy"

                );

            }
        );

    }
);