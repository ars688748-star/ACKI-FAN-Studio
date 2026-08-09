import type { DashboardController } from "../dashboard/api/DashboardController.js";


export class DashboardWindowBridge {


public constructor(

    private readonly dashboard:
        DashboardController

){}



public async load(){

    const data =
        await this.dashboard.getDashboard();


    console.log(
        "Dashboard loaded"
    );


    console.log(
    "Dashboard widgets:",
    data.widgets.length
);


    
console.log(
    "PROJECT WIDGET:",
    data.widgets.find(
        widget => widget.id === "project"
    )
);

console.log(
"ARCHITECTURE HEALTH:",
data.widgets.find(
widget => widget.id === "project"
)?.data
);

return data;

}


}










