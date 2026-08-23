import type { ACKIOSRuntime } from "../../../../src/runtime/ACKIOSRuntime.js";
import type { GalaxyVisualizationRuntime } from "../../../../src/visualization/galaxy/GalaxyVisualizationRuntime.js";
import type { GalaxyNode } from "../../../../src/visualization/galaxy/model/GalaxyNode.js";

export class GalaxyService {

    private readonly galaxy:
        GalaxyVisualizationRuntime;

    public constructor(
        runtime: ACKIOSRuntime
    ) {

        this.galaxy =
            runtime.getService<GalaxyVisualizationRuntime>(
                "galaxyVisualization"
            );

    }

    public async initialize(): Promise<void> {}

    public start(): void {

        this.galaxy.startRendering();

    }

    public stop(): void {

        this.galaxy.stopRendering();

    }

    public isRendering(): boolean {

        return this.galaxy.isRendering();

    }

    public getCurrentFrame() {

        return this.galaxy.getCurrentFrame();

    }

    public async loadArchitecture(
        root: string
    ): Promise<void> {

        await this.galaxy.loadArchitecture(root);

    }
    public createViewport(
        width: number,
        height: number
    ) {

        return this.galaxy.createViewport(
            width,
            height
        );

    }

    public getViewport() {

        return this.galaxy.getViewport();

    }

    public selectNode(
        node: GalaxyNode
    ): void {

        this.galaxy.selectNode(node);

    }

    public getState() {

        const frame =
            this.galaxy.getCurrentFrame();

        return {

            rendering:
                this.galaxy.isRendering(),

            frame:
                frame?.frame ?? 0,

            timestamp:
                frame?.timestamp ?? 0,

            nodes:
                frame?.scene.nodes.length ?? 0,

            edges:
                frame?.scene.edges.length ?? 0,

            viewport:
                this.galaxy.getViewport()

        };

    }

}