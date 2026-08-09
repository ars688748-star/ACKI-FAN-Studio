import type { DashboardWindowBridge } from "./DashboardWindowBridge.js";
import { DashboardUIHost } from "./ui/DashboardUIHost.js";
import { ACKIOSMainView } from "./ui/views/ACKIOSMainView.js";
import type { Workspace } from "../workspace/Workspace.js";

export class WindowManager {

private readonly ui:
DashboardUIHost;


private readonly view:
ACKIOSMainView;


private readonly workspace:
Workspace;


public constructor(

dashboard:
    DashboardWindowBridge,

workspace:
    Workspace

){

    this.ui =
new DashboardUIHost(
    dashboard
);


this.workspace =
workspace;


this.view =
new ACKIOSMainView(

this.ui,

this.workspace

);
}



public async initialize(): Promise<void>{

    console.log(
        "Desktop Window Manager initialized"
    );

}



public async openMainWindow(): Promise<void>{

    console.log(
        "ACKIOS Main Window opened"
    );


    const screen =
        await this.view.render();


    console.log(
        "ACKIOS UI READY"
    );


    console.log(
    "ACKIOS MAIN VIEW READY"
);

console.log(
    "Widgets:",
    screen.widgets.length
);



console.log(
    "Galaxy Status:"
);

console.log(
    "Rendering:",
    screen.visualization.galaxy?.rendering
);

console.log(
    "Nodes:",
    screen.visualization.galaxy?.nodes
);

console.log(
    "Edges:",
    screen.visualization.galaxy?.edges
);

console.log(
    "Frame:",
    screen.visualization.galaxy?.frame
);

console.log(
"Workspace:",
screen.workspace
);

}



public async close(): Promise<void>{

    console.log(
        "Desktop Window closed"
    );

}

}

















































