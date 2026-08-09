import type { IDesktopHost } from "./IDesktopHost.js";
import type { ACKIOSRuntime } from "../runtime/ACKIOSRuntime.js";
import type { DashboardController } from "../dashboard/api/DashboardController.js";
import type { Workspace } from "../workspace/Workspace.js";

import { WindowManager } from "./WindowManager.js";
import { DashboardWindowBridge } from "./DashboardWindowBridge.js";


export class DesktopRuntimeHost
implements IDesktopHost {


private readonly windowManager: WindowManager;



public constructor(

    private readonly runtime: ACKIOSRuntime

){


const dashboardController =

          this.runtime.context.services.resolve<DashboardController>(

        "dashboardController"

    );


const workspace =

this.runtime.context.services.resolve<Workspace>(

    "workspace"

);


const dashboardBridge =

    new DashboardWindowBridge(

        dashboardController

    );


this.windowManager =

    new WindowManager(

        dashboardBridge

    ,

    workspace);


}



public async initialize(): Promise<void>{

    await this.windowManager.initialize();

    await this.runtime.initialize();

}



public async start(): Promise<void>{

    await this.runtime.start();

    await this.windowManager.openMainWindow();

}



public async stop(): Promise<void>{

    await this.windowManager.close();

    await this.runtime.stop();

}


}


















