import type { ReleaseHealthWidgetService } from "./ReleaseHealthWidgetService.js";

import {
createReleaseHealthReport
} from "./ReleaseHealthReport.js";


export class ReleaseHealthDashboardWidget {


public readonly id =
"release-health";


public readonly title =
"Release Health";



public constructor(

private readonly service:
ReleaseHealthWidgetService

){}



public async getData(){


const model =
await this.service.getWidget();



return {

model,

report:
createReleaseHealthReport(
    model
)

};


}


}
