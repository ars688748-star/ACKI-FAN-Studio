import { IRuntimeModule } from "../../IRuntimeModule.js";

import { WorkspaceModule } from "../WorkspaceModule.js";
import { ArchitectureModule } from "../ArchitectureModule.js";
import { BrainModule } from "../BrainModule.js";
import { IntelligenceModule } from "../IntelligenceModule.js";
import { AdaptationModule } from "../AdaptationModule.js";
import { FirstRunRuntimeModule } from "../FirstRunRuntimeModule.js";
import { VisualizationModule } from "../VisualizationModule.js";

export class ACKIOSModuleRegistryBuilder {

    public build(): IRuntimeModule[] {

        return [
            new WorkspaceModule(),
            new ArchitectureModule(),
            new BrainModule(),
            new IntelligenceModule(),
        new VisualizationModule(),
            new AdaptationModule(),
            new FirstRunRuntimeModule()
        ];

    }

}

