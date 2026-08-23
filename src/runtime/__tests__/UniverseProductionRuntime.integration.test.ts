import { describe, expect, test } from "vitest";

import { ACKIOSContext } from "../ACKIOSContext.js";
import { ACKIOSServiceRegistryBuilder } from "../services/ACKIOSServiceRegistryBuilder.js";

import { AckiosUniverseRuntime } from "../../visualization/universe/kernel/AckiosUniverseRuntime.js";
import type { Universe } from "../../visualization/universe/model/Universe.js";

describe(
    "Production Universe Runtime",
    () => {

        test(
            "resolves Universe from production DI and creates a real universe",
            async () => {

                const context =
                    new ACKIOSContext();

                new ACKIOSServiceRegistryBuilder().register(
                    context
                );

                const runtime =
                    context.services.resolve<AckiosUniverseRuntime>(
                        "universeRuntime"
                    );

                expect(runtime).toBeDefined();

                const universe =
                    await runtime.createUniverse();

                expect(universe).toBeDefined();

                expect(universe.id).toBe("ackios");

                expect(universe.name).toBe(
                    "ACKIOS Living System"
                );

            }
        );


        test(
            "creates a project universe from the real ACKIOS workspace",
            async () => {

                const context =
                    new ACKIOSContext();

                new ACKIOSServiceRegistryBuilder().register(
                    context
                );

                const runtime =
                    context.services.resolve<AckiosUniverseRuntime>(
                        "universeRuntime"
                    );

                const universe =
                    await runtime.createProjectUniverse(
                        process.cwd()
                    );

                expect(universe).toBeDefined();

                expect(universe.id).toBe("ackios");

                expect(universe.name).toBe(
                    "ackios"
                );

                expect(universe.id).toBe(
                    "ackios"
                );

                expect(universe.name).toBe(
                    "ackios"
                );

            }
        );


        test(
            "updates a real universe through the production kernel",
            async () => {

                const context =
                    new ACKIOSContext();

                new ACKIOSServiceRegistryBuilder().register(
                    context
                );

                const runtime =
                    context.services.resolve<AckiosUniverseRuntime>(
                        "universeRuntime"
                    );

                const universe =
                    await runtime.createProjectUniverse(
                        process.cwd()
                    );

                const result =
                    runtime.update(
                        universe
                    );

                expect(result).toBeDefined();

                expect(result.running).toBe(true);

                expect(result.frame).toBeGreaterThan(0);

                expect(result.updatedAt).toBeInstanceOf(
                    Date
                );

                expect(
                    Array.isArray(result.objects)
                ).toBe(true);

                expect(
                    result.objects.length
                ).toBeGreaterThan(0);

            }
        );

    }
);
