import type { VisualizationWidgetService } from "./VisualizationWidgetService.js";

export class VisualizationDashboardWidget {


    public readonly id =
        "visualization";


    public readonly title =
        "Visualization";


    public constructor(

        private readonly service:
            VisualizationWidgetService

    ){}


    public async getData(){

        const data = this.service.getWidget();



return data;

    }

}


