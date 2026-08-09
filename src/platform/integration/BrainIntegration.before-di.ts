import { BrainRuntimeFactory } from "../../brain/contracts/BrainRuntimeFactory.js";

export class BrainIntegration {

    private readonly bridge = BrainRuntimeFactory.create();

    public async initialize(): Promise<void> {

    }

    public async start(): Promise<void> {

        await this.bridge.initialize();

    }

    public async stop(): Promise<void> {

        await this.bridge.shutdown();

    }

}


