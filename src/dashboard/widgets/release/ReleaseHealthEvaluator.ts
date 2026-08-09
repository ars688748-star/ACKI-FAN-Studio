import type { HealthEngine } from "../../../health/HealthEngine.js";
import type { BrainSystem } from "../../../brain/integration/BrainSystem.js";
import type { ArchitectureGraphProvider } from "../../../architecture/ArchitectureGraphProvider.js";
import type { ReleaseHealthService } from "../../../release/health/ReleaseHealthService.js";


export interface ReleaseHealthState {

runtime:
"READY" | "ERROR";

brain:
"ONLINE" | "OFFLINE";

dashboard:
"READY" | "ERROR";

architecture:
"OK" | "WARNING";

fixes:
number;

build:
"PASS" | "FAIL";

tests:
"PASS" | "FAIL";

}


export class ReleaseHealthEvaluator {

public constructor(

private readonly health:
HealthEngine,

private readonly brain:
BrainSystem,

private readonly architecture:
ArchitectureGraphProvider,

private readonly releaseHealth:
ReleaseHealthService

){}


public async evaluate():
Promise<ReleaseHealthState> {

const context =
await this.architecture.getContext(".");

const fixes =
context.violations?.length ?? 0;

const release =
this.releaseHealth.check();

return {

runtime:
"READY",

brain:
"ONLINE",

dashboard:
"READY",

architecture:
fixes === 0
? "OK"
: "WARNING",

fixes,

build:
release.healthy
? "PASS"
: "FAIL",

tests:
release.healthy
? "PASS"
: "FAIL"

};

}

}
