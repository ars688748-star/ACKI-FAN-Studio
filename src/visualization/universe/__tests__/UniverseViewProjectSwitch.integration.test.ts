import { describe, expect, test, vi } from "vitest";

import { UniverseView } from "../../../../desktop/app/src/renderer/views/UniverseView.js";

describe(
    "UniverseView Project Switch",
    () => {

        test(
            "replaces the complete Universe identity on refresh",
            async () => {

                const universeA = {
                    id: "project-a",
                    name: "project-a",
                    objects: [
                        {
                            id: "a-object",
                            type: "planet",
                            position: {
                                x: 0,
                                y: 0,
                                z: 0
                            }
                        }
                    ]
                };

                const universeB = {
                    id: "project-b",
                    name: "project-b",
                    objects: [
                        {
                            id: "b-object",
                            type: "planet",
                            position: {
                                x: 10,
                                y: 10,
                                z: 0
                            }
                        }
                    ]
                };

                globalThis.window = {
                    ackios: {
                        universe: {
                            getUniverse:
                                vi.fn()
                                    .mockResolvedValueOnce(universeA)
                                    .mockResolvedValueOnce(universeB),

                            update:
                                vi.fn()
                                    .mockResolvedValue({
                                        objects:
                                            universeB.objects
                                    })
                        }
                    }
                };

                globalThis.document = {
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn()
                };

                const view =
                    new UniverseView();

                view.renderUniverse =
                    vi.fn();

                await view.universeRefreshHandler();

                expect(
                    view.universe.id
                ).toBe("project-a");

                await view.universeRefreshHandler();

                expect(
                    view.universe.id
                ).toBe("project-b");

                expect(
                    view.universe.name
                ).toBe("project-b");

                expect(
                    view.universe.objects[0].id
                ).toBe("b-object");

            }
        );

    }
);
