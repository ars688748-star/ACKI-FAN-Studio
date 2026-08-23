import { describe, expect, test } from "vitest";

import {
    ReleaseGateEngine,
    type ReleaseProcessRunner,
    type ReleaseRuntime
} from "../ReleaseGateEngine.js";

import { RuntimeState } from "../../../runtime/lifecycle/RuntimeState.js";

describe(
    "ReleaseGateEngine",
    () => {

        test(
            "passes final release gate",
            async () => {

                const processRunner:
                    ReleaseProcessRunner = {

                    async run() {
                        return 0;
                    }

                };

                const runtime:
                    ReleaseRuntime = {

                    getStatus() {

                        return {
                            state:
                                RuntimeState.Running
                        };

                    }

                };

                const engine =
                    new ReleaseGateEngine(
                        processRunner,
                        runtime
                    );

                const report =
                    await engine.run();

                expect(
                    report.ready
                ).toBe(true);

                expect(
                    report.checks.length
                ).toBe(4);

            }
        );

    }
);
