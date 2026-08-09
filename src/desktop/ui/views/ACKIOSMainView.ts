import type { DashboardUIHost } from "../DashboardUIHost.js";
import { GalaxyStatusMapper } from "../models/GalaxyStatusMapper.js";
import type { ACKIOSMainViewModel } from "../models/ACKIOSMainViewModel.js";
import type { Workspace } from "../../../workspace/Workspace.js";
import type { GalaxyRenderContext } from "../../../visualization/galaxy/rendering/GalaxyRenderContext.js";
import type { PluginStatusModel } from "../models/PluginStatusModel.js";

type VisualizationWidgetData = {
    galaxy?: {
        frame?: GalaxyRenderContext;
    };
    universe?: unknown;
};


import { WorkspaceStatusMapper } from "../models/WorkspaceStatusMapper.js";

export class ACKIOSMainView {

public constructor(

private readonly ui:
DashboardUIHost,

private readonly workspace:
Workspace

){}


public async render(): Promise<ACKIOSMainViewModel>{

const dashboard =
    await this.ui.render();


const widgets =
    dashboard.widgets;


const visualization =
    widgets.find(
        widget =>
            widget.id === "visualization"
    );


const plugins =
    widgets.find(
        widget =>
            widget.id === "plugins"
    );


const brain =
    widgets.find(
        widget =>
            widget.id === "brain"
    );


const health =
    widgets.find(
        widget =>
            widget.id === "health"
    );


return {

application:
    "ACKIOS",


status:
    "ready",



system: {

    runtime:
        "running",

    brain:
        brain ? "online" : "unknown",

    health:
        health ? "online" : "unknown"

},



visualization: {

    galaxy:
    (visualization?.data as VisualizationWidgetData).galaxy!.frame!
        ? GalaxyStatusMapper.map(
            (visualization?.data as VisualizationWidgetData).galaxy!.frame!
          )
        : undefined,


    universe:
        (visualization?.data as VisualizationWidgetData)?.universe

},



plugins:

    plugins?.data as PluginStatusModel | undefined,



workspace:

    this.workspace
        ? WorkspaceStatusMapper.map(
            this.workspace.getState()
          )
        : undefined,



widgets:

    widgets.map(

        widget => ({

            id:
                widget.id,

            title:
                widget.title

        })

    )

};


}

}




