import type { DashboardService } from "../core/DashboardService.js";

export class DashboardController {

public constructor(

    private readonly dashboard:

        DashboardService

){}


public async getDashboard(){

    const widgets = [];

    for (const widget of this.dashboard.widgets()) {

        const data =
            await widget.getData();

        widgets.push({

            id:

                widget.id,

            title:

                widget.title,

            data

        });

    }

    return {

        widgets

    };

}

}


