import type { GalaxyNode } from "../../../../src/visualization/galaxy/model/GalaxyNode.js";
import { GalaxyService } from "./GalaxyService.js";

export class GalaxyHost {

    public constructor(
        private readonly service: GalaxyService
    ) {}

    public async initialize(): Promise<void> {

        await this.service.initialize();

    }

    public start(): void {

        this.service.start();

    }

    public stop(): void {

        this.service.stop();

    }

    public getFrame() {

        return this.service.getCurrentFrame();

    }

    public getState() {

        return this.service.getState();

    }

    public async loadArchitecture(
        root: string
    ): Promise<void> {

        await this.service.loadArchitecture(root);

    }
    public resize(
        width: number,
        height: number
    ) {

        return this.service.createViewport(
            width,
            height
        );

    }

    public selectNode(
        node: GalaxyNode
    ): void {

        this.service.selectNode(
            node
        );

    }

}