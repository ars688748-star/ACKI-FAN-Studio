import type { ReleaseHealthWidgetModel } from "./ReleaseHealthWidgetModel.js";

import type { HealthEngine } from "../../../health/HealthEngine.js";
import type { BrainSystem } from "../../../brain/integration/BrainSystem.js";
import type { ArchitectureGraphProvider } from "../../../architecture/ArchitectureGraphProvider.js";
import type { ReleaseHealthService } from "../../../release/health/ReleaseHealthService.js";

import { ReleaseHealthEvaluator } from "./ReleaseHealthEvaluator.js";

export class ReleaseHealthWidgetService {

private readonly evaluator:
ReleaseHealthEvaluator;


public constructor(

private readonly health:
HealthEngine,

private readonly brain:
BrainSystem,

private readonly architecture:
ArchitectureGraphProvider,

private readonly releaseHealth:
ReleaseHealthService

){

this.evaluator =
    new ReleaseHealthEvaluator(
        health,
        brain,
        architecture,
        releaseHealth
    );

}


public async getWidget():
Promise<ReleaseHealthWidgetModel> {

const state =
    await this.evaluator.evaluate();

return {

title:
    "Release Health",

...state

};

}

}
