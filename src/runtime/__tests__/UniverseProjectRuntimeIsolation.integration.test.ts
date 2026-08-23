import { describe, expect, test } from "vitest";

import { ACKIOSContext } from "../ACKIOSContext.js";
import { ACKIOSServiceRegistryBuilder } from "../services/ACKIOSServiceRegistryBuilder.js";
import type { AckiosUniverseRuntime } from "../../visualization/universe/kernel/AckiosUniverseRuntime.js";

describe(
    "Production Project Universe Isolation",
    () => {

        test(
            "project universe does not contain ACKIOS runtime layer",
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

                const names =
                    universe.objects.map(
                        object => object.name
                    );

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

    }
);
