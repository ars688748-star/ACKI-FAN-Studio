import { describe, expect, test } from "vitest";

import { ObjectRemover } from "../ObjectRemover.js";

import { ObjectRegistry } from "../ObjectRegistry.js";

describe(
    "ObjectRemover",
    () => {

        test(
            "removes object from registry",
            () => {

                const registry =
                    new ObjectRegistry();

                const remover =
                    new ObjectRemover();

                registry.add(
                    "memory-engine",
                    {
                        id: "memory-engine"
                    }
                );

                remover.remove(
                    registry,
                    "memory-engine"
                );

                expect(
                    registry.get(
                        "memory-engine"
                    )
                ).toBeUndefined();

            }
        );

    }
);
