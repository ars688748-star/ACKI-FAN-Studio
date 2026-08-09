import type { DashboardWidget } from "../../core/DashboardWidget.js";
import type { ProjectWidgetService } from "./ProjectWidgetService.js";

export class ProjectDashboardWidget implements DashboardWidget {


public readonly id =
    "project";


public readonly title =
    "Project";



public constructor(

private readonly service:
    ProjectWidgetService

){}



public getData():
unknown {

    return this.service.getWidget();

}

}
