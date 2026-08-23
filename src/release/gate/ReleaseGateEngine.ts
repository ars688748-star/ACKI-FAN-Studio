import type { ReleaseGateCheck } from "./ReleaseGateCheck.js";
import type { ReleaseGateReport } from "./ReleaseGateReport.js";
import type { RuntimeStatus } from "../../runtime/lifecycle/RuntimeStatus.js";

import { PlatformDetector } from "../../platform/PlatformDetector.js";

export interface ReleaseProcessRunner {

    run(
        command: string,
        args: string[],
        cwd?: string
    ): Promise<number>;

}

export interface ReleaseRuntime {

    getStatus(): RuntimeStatus;

}

export class ReleaseGateEngine {

    public constructor(

        private readonly processRunner: ReleaseProcessRunner,

        private readonly runtime: ReleaseRuntime

    ) {}

    public async run(): Promise<ReleaseGateReport> {

        const checks: ReleaseGateCheck[] = [];

        let buildExitCode = 1;

        try {

            buildExitCode =
                await this.processRunner.run(
                    "npm",
                    ["run", "build"]
                );

        } catch (error) {

            checks.push({

                name: "build",

                passed: false,

                message:
                    `npm run build execution failed: ${String(error)}`

            });

        }

        if (
            !checks.some(
                check => check.name === "build"
            )
        ) {

            checks.push({

                name: "build",

                passed:
                    buildExitCode === 0,

                message:
                    buildExitCode === 0
                        ? "npm run build passed"
                        : `npm run build failed with exit code ${buildExitCode}`

            });

        }

        let testExitCode = 1;

        try {

            testExitCode =
                await this.processRunner.run(
                    "npm",
                    ["test"]
                );

        } catch (error) {

            checks.push({

                name: "tests",

                passed: false,

                message:
                    `npm test execution failed: ${String(error)}`

            });

        }

        if (
            !checks.some(
                check => check.name === "tests"
            )
        ) {

            checks.push({

                name: "tests",

                passed:
                    testExitCode === 0,

                message:
                    testExitCode === 0
                        ? "npm test passed"
                        : `npm test failed with exit code ${testExitCode}`

            });

        }

        const runtimeStatus =
            this.runtime.getStatus();

        const runtimeReady =
            runtimeStatus.state === "Running";

        checks.push({

            name: "runtime",

            passed:
                runtimeReady,

            message:
                runtimeReady
                    ? "ACKIOS runtime is Running"
                    : `ACKIOS runtime state: ${runtimeStatus.state}`

        });

        const platform =
            PlatformDetector.detect();

        const platformDetected =
            Boolean(
                platform.platform &&
                platform.architecture &&
                platform.nodeVersion
            );

        checks.push({

            name: "platform",

            passed:
                platformDetected,

            message:
                platformDetected
                    ? `Platform detected: ${platform.platform}/${platform.architecture}, Node ${platform.nodeVersion}`
                    : "Platform detection returned incomplete information"

        });

        return {

            ready:
                checks.every(
                    check => check.passed
                ),

            checks,

            createdAt:
                new Date()

        };

    }

}
