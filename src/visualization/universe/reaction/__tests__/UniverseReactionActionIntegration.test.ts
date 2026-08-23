import { describe, expect, test } from "vitest";

import { UniverseReactionFactory } from "../UniverseReactionFactory.js";

import { UniverseActionFactory } from "../../action/UniverseActionFactory.js";

describe(
    "UniverseReactionActionIntegration",
    () => {

        test(
            "converts planet alert reaction into executable action",
            () => {

                const reaction =
                    UniverseReactionFactory.create();

                const actionRuntime =
                    UniverseActionFactory.create();

                const result =
                    reaction.process(
                        "planet-alert"
                    );

                expect(
                    result.reaction
                ).toBe(
                    "critical"
                );

                const action =
                    {
                        type: "object-state" as const,
                        targetId: "memory-engine",
                        payload: {
                            state: result.reaction
                        }
                    };

                const execution =
                    actionRuntime.run(
                        action
                    );

                expect(
                    execution.executed
                ).toBe(
                    true
                );

                expect(
                    execution.action.targetId
                ).toBe(
                    "memory-engine"
                );

            }
        );

    }
);