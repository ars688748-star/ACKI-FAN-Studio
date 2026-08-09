import type { BrainRuntimeContract } from "./BrainRuntimeContract.js";
import { BrainRuntimeBridge } from "../integration/BrainRuntimeBridge.js";

export class BrainIntegrationAdapter implements BrainRuntimeContract {

public constructor(
private readonly bridge:
BrainRuntimeBridge
){}


public async initialize():
Promise<void> {

await this.bridge.initialize();

}


public async shutdown():
Promise<void> {

await this.bridge.shutdown();

}

}
