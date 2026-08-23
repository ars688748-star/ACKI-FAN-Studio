import { ArchitectureAnalyzer } from "./ArchitectureAnalyzer.js";
import { DependencyAnalyzer } from "./DependencyAnalyzer.js";
import { ProjectIntelligenceEngine } from "./ProjectIntelligenceEngine.js";
import { RiskAnalyzer } from "./RiskAnalyzer.js";
import { IntelligenceStructureScanner } from "./IntelligenceStructureScanner.js";
import { TechnologyDetector } from "./TechnologyDetector.js";
import { JsonService } from "../services/JsonService.js";

export class ProjectIntelligenceBuilder {

    build(): ProjectIntelligenceEngine {

        const scanner =
            new IntelligenceStructureScanner();

        const json =
            new JsonService();

        return new ProjectIntelligenceEngine(
            new TechnologyDetector(),
            new ArchitectureAnalyzer(),
            new DependencyAnalyzer(json),
            new RiskAnalyzer(),
            scanner,
            json
        );

    }

}
