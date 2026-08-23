import { describe, expect, test, vi } from "vitest";

import { ViewHost } from "../../../desktop/app/src/renderer/ViewHost.js";

describe(
    "ViewHost Universe lifecycle",
    () => {

        test(
            "stops previous Universe view when switching to another view",
            async () => {

                const viewHost =
                    new ViewHost();

                const universeView =
                    viewHost.get("universe");

                const workspaceView =
                    viewHost.get("workspace");

                const universeStop =
                    vi
                        .spyOn(
                            universeView,
                            "stop"
                        )
                        .mockImplementation(
                            () => {}
                        );

                vi
                    .spyOn(
                        universeView,
                        "mount"
                    )
                    .mockImplementation(
                        async () => {}
                    );

                vi
                    .spyOn(
                        workspaceView,
                        "mount"
                    )
                    .mockImplementation(
                        async () => {}
                    );

                await viewHost.mount(
                    "universe"
                );

                universeStop.mockClear();

                await viewHost.mount(
                    "workspace"
                );

                expect(
                    universeStop
                ).toHaveBeenCalledTimes(1);

            }
        );

    }
);
