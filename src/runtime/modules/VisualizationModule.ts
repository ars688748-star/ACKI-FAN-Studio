import { GalaxyVisualizationRuntime } from "../../visualization/galaxy/GalaxyVisualizationRuntime.js";
import { IRuntimeModule } from "../IRuntimeModule.js";
import { ACKIOSContext } from "../ACKIOSContext.js";
import { Workspace } from "../../workspace/Workspace.js";

export class VisualizationModule implements IRuntimeModule {

private galaxy!: GalaxyVisualizationRuntime;

private context!: ACKIOSContext;


public async initialize(
    context: ACKIOSContext
): Promise<void> {

    this.context = context;


    this.galaxy =
        context.services.resolve<GalaxyVisualizationRuntime>(
            "galaxyVisualization"
        );


    this.galaxy.initialize();

}



public async start(): Promise<void> {


    const workspace =
        this.context.services.resolve<Workspace>(
            "workspace"
        );


    const state =
        workspace.getState();



    await this.galaxy.loadArchitecture(

        state.project.root

    );


    this.galaxy.startRendering();


}



public async stop(): Promise<void> {

    this.galaxy.stopRendering();

}



public async dispose(): Promise<void> {


}

}
