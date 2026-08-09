import type { BrainRuntimeContract } from "../../brain/contracts/BrainRuntimeContract.js";
import { BrainRuntimeFactory } from "../../brain/contracts/BrainRuntimeFactory.js";

export class BrainIntegration {

    public static createDefault(): BrainIntegration {

        return new BrainIntegration(

            BrainRuntimeFactory.create()

        );

    }

    public constructor(
        private readonly bridge: BrainRuntimeContract
    ) {}

    public async initialize(): Promise<void> {

    }

    public async start(): Promise<void> {

        await this.bridge.initialize();

    }

    public async stop(): Promise<void> {

        await this.bridge.shutdown();

    }

}




