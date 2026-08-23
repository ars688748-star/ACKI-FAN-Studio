import { ReleaseGateEngine } from "./ReleaseGateEngine.js";
import { ReleaseGateService } from "./ReleaseGateService.js";

import type { ServiceContainer } from "../../core/ServiceContainer.js";
import type { ProcessRunner } from "../../infrastructure/ProcessRunner.js";
import type { ACKIOSRuntime } from "../../runtime/ACKIOSRuntime.js";

export class ReleaseGateFactory {

    public static create(
        container: ServiceContainer
    ): ReleaseGateService {

        const processRunner =
            container.resolve<ProcessRunner>(
                "processRunner"
            );

        const runtime =
            container.resolve<ACKIOSRuntime>(
                "ackiosRuntime"
            );

        return new ReleaseGateService(

            new ReleaseGateEngine(
                processRunner,
                runtime
            )

        );

    }

}
