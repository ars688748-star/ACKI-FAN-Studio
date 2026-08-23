import { describe, expect, test } from "vitest";

import { UniverseController } from "../UniverseController.js";

import type { Universe } from "../../model/Universe.js";

import type { UniverseEvent } from "../../events/UniverseEvent.js";

import type { UniverseLiveRuntime } from "../../tick/UniverseLiveRuntime.js";


describe(
    "UniverseController",
    () => {

        test(
            "creates universe controller",
            () => {

                const liveRuntime = {

                    update: (
                        universe: Universe
                    ) => ({
                        universe,
                        renderedObjects: []
                    }),

                    processEvent: (
                        event: UniverseEvent,
                        universe: Universe
                    ): Universe => universe

                } as UniverseLiveRuntime;


                const controller =
                    new UniverseController(
                        liveRuntime
                    );


                expect(
                    controller
                ).toBeDefined();

            }
        );


        test(
            "returns updated universe after event",
            () => {

                const liveRuntime = {

                    update: (
                        universe: Universe
                    ) => ({
                        universe,
                        renderedObjects: []
                    }),

                    processEvent: (
                        event: UniverseEvent,
                        universe: Universe
                    ): Universe => {

                        return {

                            ...universe,

                            objects:
                                universe.objects.map(
                                    object =>

                                        object.id === event.targetId

                                            ? {

                                                ...object,

                                                health:
                                                    "critical"

                                            }

                                            : object
                                )

                        };

                    }

                } as UniverseLiveRuntime;


                const controller =
                    new UniverseController(
                        liveRuntime
                    );


                const universe: Universe = {

                    id:
                        "universe-1",

                    name:
                        "ACKIOS",

                    createdAt:
                        new Date(),

                    objects: [

                        {

                            id:
                                "memory-engine",

                            name:
                                "Memory Engine",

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

                            }

                        }

                    ]

                };


                controller.update(
                    universe
                );


                const updated =
                    controller.dispatchEvent(

                        {

                            id:
                                "event-1",

                            type:
                                "planet-alert",

                            targetId:
                                "memory-engine",

                            message:
                                "architecture failure",

                            createdAt:
                                new Date()

                        }

                    );


                expect(
                    updated
                ).toBeDefined();


                expect(
                    updated
                        .objects[0]
                        .health
                ).toBe(
                    "critical"
                );


                expect(
                    universe
                        .objects[0]
                        .health
                ).toBe(
                    "healthy"
                );

            }
        );

    }
);
