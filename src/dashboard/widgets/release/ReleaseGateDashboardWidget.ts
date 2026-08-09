import type { ReleaseHealthWidgetService } from "./ReleaseHealthWidgetService.js";

import {
createReleaseControlPresentation
} from "./ReleaseControlPresentation.js";


export class ReleaseGateDashboardWidget {


public readonly id =
"release-gate";


public readonly title =
"Release Gate";



public constructor(

private readonly service:
ReleaseHealthWidgetService

){}



public async getData(){


const model =
await this.service.getWidget();


return createReleaseControlPresentation(model);


}


}
