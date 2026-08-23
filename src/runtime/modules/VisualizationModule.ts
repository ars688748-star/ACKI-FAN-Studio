import { GalaxyVisualizationRuntime } from "../../visualization/galaxy/GalaxyVisualizationRuntime.js";
import { IRuntimeModule } from "../IRuntimeModule.js";
import { ACKIOSContext } from "../ACKIOSContext.js";

export class VisualizationModule implements IRuntimeModule {

    private galaxy!: GalaxyVisualizationRuntime;

    public async initialize(
        context: ACKIOSContext
    ): Promise<void> {

        this.galaxy =
            context.services.resolve<GalaxyVisualizationRuntime>(
                "galaxyVisualization"
            );

        this.galaxy.initialize();

    }

    public async start(): Promise<void> {

        this.galaxy.startRendering();

    }

    public async stop(): Promise<void> {

        this.galaxy.stopRendering();

    }

    public async dispose(): Promise<void> {}

}
