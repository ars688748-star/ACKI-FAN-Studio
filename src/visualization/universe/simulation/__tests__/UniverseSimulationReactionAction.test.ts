import { describe, expect, test } from "vitest";

import { UniverseSimulationRuntime } from "../UniverseSimulationRuntime.js";

import { UniverseRuntime } from "../../runtime/UniverseRuntime.js";

import { UniverseRenderer } from "../../renderer/UniverseRenderer.js";

import type { Universe } from "../../model/Universe.js";

describe(
    "UniverseSimulationRuntime Reaction Action",
    () => {

        test(
            "routes universe event through reaction and action runtime",
            () => {

                const runtime =
                    new UniverseRuntime(
                        {
                            resolve: () => "stable"
                        } as never,
                        {
                            resolve: () => ({
                                mode: "idle",
                                intensity: 0,
                                speed: 0
                            })
                        } as never,
                        {
                            focus: () => undefined
                        } as never
                    );

                const reactionCalls: string[] = [];

                const actionCalls: string[] = [];

                const reactionRuntime = {

                    process: (
                        eventType: string
                    ) => {

                        reactionCalls.push(
                            eventType
                        );

                        return {
                            reaction: "critical"
                        };

                    }

                };

                const actionRuntime = {

                    run: (
                        action: {
                            type: string;
                            targetId: string;
                            payload: unknown;
                        }
                    ) => {

                        actionCalls.push(
                            action.type
                        );

                        return {
                            executed: true,
                            action
                        };

                    }

                };

                const simulation =
                    new UniverseSimulationRuntime(
                        runtime,
                        new UniverseRenderer(),
                        reactionRuntime as never,
                        actionRuntime as never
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

                simulation.processEvent(
                    {
                        id: "event-1",
                        type: "planet-alert",
                        targetId: "memory-engine",
                        message: "architecture failure",
                        createdAt: new Date(),
                        health: "critical",
                        source: "architecture-analyzer"
                    },
                    universe
                );

                expect(
                    reactionCalls
                ).toEqual(
                    [
                        "planet-alert"
                    ]
                );

                expect(
                    actionCalls
                ).toEqual(
                    [
                        "object-state"
                    ]
                );

            }
        );

    }
);