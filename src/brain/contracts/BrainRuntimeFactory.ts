import type { BrainRuntimeContract } from "./BrainRuntimeContract.js";
import { BrainRuntimeBridge } from "../integration/BrainRuntimeBridge.js";
import { BrainRuntimeBuilder } from "../runtime/host/BrainRuntimeBuilder.js";
import { CognitiveRuntimeFactory } from "../cognition/factory/CognitiveRuntimeFactory.js";

export class BrainRuntimeFactory {

public static create():
BrainRuntimeContract {

return new BrainRuntimeBridge(

new BrainRuntimeBuilder().build(),

CognitiveRuntimeFactory.create()

);

}

}
