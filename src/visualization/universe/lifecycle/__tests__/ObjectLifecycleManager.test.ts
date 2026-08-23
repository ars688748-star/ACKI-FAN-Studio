import { describe, expect, test } from "vitest";

import { ObjectLifecycleManager } from "../ObjectLifecycleManager.js";
import { ObjectRegistry } from "../ObjectRegistry.js";

import type { Universe } from "../../model/Universe.js";
import type { CelestialObject } from "../../model/CelestialObject.js";

describe(
    "ObjectLifecycleManager",
    () => {

        test(
            "registers object into immutable universe state",
            () => {

                const lifecycle =
                    new ObjectLifecycleManager(
                        new ObjectRegistry()
                    );

                const object: CelestialObject = {

                    id: "memory-engine",

                    name: "Memory Engine",

                    type: "planet",

                    importance: 4,

                    health: "healthy",

                    position: {

                        x: 0,

                        y: 0,

                        z: 0

                    }

                };

                const universe: Universe = {

                    id: "universe-1",

                    name: "ACKIOS",

                    createdAt: new Date(),

                    objects: []

                };

                const updated =
                    lifecycle.register(
                        universe,
                        object
                    );

                expect(
                    updated.objects
                ).toHaveLength(1);

                expect(
                    updated.objects[0].id
                ).toBe(
                    "memory-engine"
                );

                expect(
                    universe.objects
                ).toHaveLength(0);

            }
        );


        test(
            "removes object from immutable universe state",
            () => {

                const lifecycle =
                    new ObjectLifecycleManager(
                        new ObjectRegistry()
                    );

                const object: CelestialObject = {

                    id: "memory-engine",

                    name: "Memory Engine",

                    type: "planet",

                    importance: 4,

                    health: "healthy",

                    position: {

                        x: 0,

                        y: 0,

                        z: 0

                    }

                };

                const universe: Universe = {

                    id: "universe-1",

                    name: "ACKIOS",

                    createdAt: new Date(),

                    objects: [
                        object
                    ]

                };

                const updated =
                    lifecycle.remove(
                        universe,
                        object.id
                    );

                expect(
                    updated.objects
                ).toHaveLength(0);

                expect(
                    universe.objects
                ).toHaveLength(1);

                expect(
                    universe.objects[0].id
                ).toBe(
                    "memory-engine"
                );

            }
        );

    }
);
