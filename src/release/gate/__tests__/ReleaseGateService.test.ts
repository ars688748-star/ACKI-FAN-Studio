import { describe, expect, test } from "vitest";

import { ReleaseGateService } from "../ReleaseGateService.js";
import { ReleaseGateEngine } from "../ReleaseGateEngine.js";

import type {
    ReleaseProcessRunner,
    ReleaseRuntime
} from "../ReleaseGateEngine.js";

import { RuntimeState } from "../../../runtime/lifecycle/RuntimeState.js";

describe(
    "ReleaseGateService",
    () => {

        test(
            "creates release decision",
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

                const service =
                    new ReleaseGateService(

                        new ReleaseGateEngine(
                            processRunner,
                            runtime
                        )

                    );

                const report =
                    await service.validate();

                expect(
                    report.checks.length
                ).toBe(4);

                expect(
                    report.ready
                ).toBe(true);

            }
        );

    }
);
