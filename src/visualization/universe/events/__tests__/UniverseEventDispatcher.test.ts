import { describe, expect, test } from "vitest";

import { UniverseEventDispatcher } from "../UniverseEventDispatcher.js";

import type { Universe } from "../../model/Universe.js";


describe(
    "UniverseEventDispatcher",
    () => {

        test(
            "updates target planet health from planet alert",
            () => {

                const dispatcher =
                    new UniverseEventDispatcher();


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


                const updated =
                    dispatcher.dispatch(

                        {

                            id: "event-1",

                            type: "planet-alert",

                            targetId: "memory-engine",

                            message: "architecture failure",

                            createdAt: new Date()

                        },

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
