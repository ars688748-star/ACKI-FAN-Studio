import type { ReleaseGateWidgetModel } from "./ReleaseGateWidgetModel.js";

import type { ReleaseHealthWidgetService } from "./ReleaseHealthWidgetService.js";

import {
evaluateReleaseGate
} from "./ReleaseGate.js";


export class ReleaseGateWidgetService {


public constructor(

private readonly health:
ReleaseHealthWidgetService

){}



public async getWidget():
Promise<ReleaseGateWidgetModel> {


const model =
await this.health.getWidget();


const gate =
evaluateReleaseGate(model);



return {

title:
"Release Gate",

status:
gate.status,

reasons:
gate.reasons,

warnings:
gate.warnings

};


}


}
