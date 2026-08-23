import { UniverseService } from "./UniverseService.js";

export class UniverseHost {

    public constructor(
        private readonly service:
            UniverseService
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

    public async loadProject(
        root: string
    ): Promise<void> {

        await this.service.loadProject(
            root
        );

    }

    public getUniverse() {

        return this.service.getUniverse();

    }
    public async refreshProject() {

        return await this.service.refreshProject();

    }

    public update() {

        return this.service.update();

    }

    public getState() {

        return this.service.getState();

    }

}