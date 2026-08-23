import { DashboardRegistry } from "./DashboardRegistry.js";

import { PluginDashboardWidget } from "../widgets/plugins/PluginDashboardWidget.js";

import { PluginWidgetService } from "../widgets/plugins/PluginWidgetService.js";
import { ArchitectureDashboardWidget } from "../widgets/architecture/ArchitectureDashboardWidget.js";
import { ArchitectureWidgetService } from "../widgets/architecture/ArchitectureWidgetService.js";
import { HealthDashboardWidget } from "../widgets/health/HealthDashboardWidget.js";
import { HealthWidgetService } from "../widgets/health/HealthWidgetService.js";
import { BrainDashboardWidget } from "../widgets/brain/BrainDashboardWidget.js";
import { BrainWidgetService } from "../widgets/brain/BrainWidgetService.js";
import { CognitionDashboardWidget } from "../widgets/cognition/CognitionDashboardWidget.js";
import { CognitionWidgetService } from "../widgets/cognition/CognitionWidgetService.js";
import { IntelligenceDashboardWidget } from "../widgets/intelligence/IntelligenceDashboardWidget.js";
import { IntelligenceWidgetService } from "../widgets/intelligence/IntelligenceWidgetService.js";
import { ProjectDashboardWidget } from "../widgets/project/ProjectDashboardWidget.js";
import { ProjectWidgetService } from "../widgets/project/ProjectWidgetService.js";
import { ArchitectureFixDashboardWidget } from "../widgets/fix/ArchitectureFixDashboardWidget.js";
import { ReleaseHealthDashboardWidget } from "../widgets/release/ReleaseHealthDashboardWidget.js";
import { ReleaseHealthWidgetService } from "../widgets/release/ReleaseHealthWidgetService.js";
import { ReleaseHealthFactory } from "../../release/health/ReleaseHealthFactory.js";
import { ReleaseGateDashboardWidget } from "../widgets/release/ReleaseGateDashboardWidget.js";
import { ReleaseAuditDashboardWidget } from "../widgets/release/audit/ReleaseAuditDashboardWidget.js";
import { ReleaseAuditWidgetService } from "../widgets/release/audit/ReleaseAuditWidgetService.js";
import { ReleaseControlDashboardWidget } from "../widgets/release/audit/ReleaseControlDashboardWidget.js";
import { ReleaseControlService } from "../widgets/release/audit/ReleaseControlService.js";

import { ArchitectureFixWidgetService } from "../widgets/fix/ArchitectureFixWidgetService.js";

import type { PluginExplorerProvider } from "../../plugins/explorer/provider/PluginExplorerProvider.js";
import type { ArchitectureGraphProvider } from "../../architecture/ArchitectureGraphProvider.js";
import type { HealthEngine } from "../../health/HealthEngine.js";
import type { BrainSystem } from "../../brain/integration/BrainSystem.js";
import type { CognitiveRuntime } from "../../brain/cognition/runtime/CognitiveRuntime.js";
import type { ProjectIntelligenceEngine } from "../../intelligence/ProjectIntelligenceEngine.js";
import type { Toolkit } from "../../Toolkit.js";
import { VisualizationDashboardWidget } from "../widgets/visualization/VisualizationDashboardWidget.js";
import { VisualizationWidgetService } from "../widgets/visualization/VisualizationWidgetService.js";
import type { IntelligenceSnapshotService } from "../../intelligence/snapshot/IntelligenceSnapshotService.js";
import { ArchitectureRecommendationService } from "../../intelligence/recommendation/ArchitectureRecommendationService.js";
import { ArchitectureFixService } from "../../intelligence/fix/ArchitectureFixService.js";
import type { Workspace } from "../../workspace/Workspace.js";
import type { GalaxyVisualizationRuntime } from "../../visualization/galaxy/GalaxyVisualizationRuntime.js";
import type { AckiosUniverseRuntime } from "../../visualization/universe/kernel/AckiosUniverseRuntime.js";



export class DashboardBuilder {



    public build(

        pluginProvider:

            PluginExplorerProvider,


        architectureProvider:

            ArchitectureGraphProvider,


        healthEngine:

            HealthEngine,


        brainSystem:

            BrainSystem,


        cognitiveRuntime:

            CognitiveRuntime,


        projectIntelligence:

    ProjectIntelligenceEngine,


intelligenceSnapshot:

    IntelligenceSnapshotService,


    galaxyVisualization:

        GalaxyVisualizationRuntime,


    universeRuntime:

        AckiosUniverseRuntime,


    toolkit:

        Toolkit,

    workspace:

        Workspace


):

    DashboardRegistry {


        const registry =

            new DashboardRegistry();



        const pluginService =

            new PluginWidgetService(

                pluginProvider

            );



        registry.register(

            new PluginDashboardWidget(

                pluginService

            )

        );



        const architectureService =

            new ArchitectureWidgetService(

                architectureProvider

            );



        registry.register(

            new ArchitectureDashboardWidget(

                architectureService

            )

        );




        const healthService =

            new HealthWidgetService(

                healthEngine

            );


        registry.register(

            new HealthDashboardWidget(

                healthService

            )

        );



        const brainService =

            new BrainWidgetService(

                brainSystem

            );


        registry.register(

            new BrainDashboardWidget(

                brainService

            )

        );



        const cognitionService =

            new CognitionWidgetService(

                cognitiveRuntime

            );


        registry.register(

            new CognitionDashboardWidget(

                cognitionService

            )

        );



        const intelligenceService =

        new IntelligenceWidgetService(

        intelligenceSnapshot,

        workspace

    );


        registry.register(

            new IntelligenceDashboardWidget(

                intelligenceService

            )

        );


    
    const architectureRecommendations =
new ArchitectureRecommendationService();


const architectureFix =

new ArchitectureFixService();


const architectureFixWidgetService =

new ArchitectureFixWidgetService(
    architectureProvider
);

const projectService =

new ProjectWidgetService(

    workspace,

    healthEngine,

    intelligenceSnapshot,

architectureProvider,

architectureRecommendations,

architectureFix

);


registry.register(

    new ProjectDashboardWidget(

        projectService

    )

);


registry.register(

    new ArchitectureFixDashboardWidget(

        architectureFixWidgetService

    )

);



const releaseHealthCoreService =

ReleaseHealthFactory.create();


const releaseHealthService =

new ReleaseHealthWidgetService(

    healthEngine,

    brainSystem,

    architectureProvider,

    releaseHealthCoreService

);


registry.register(

    new ReleaseHealthDashboardWidget(

        releaseHealthService

    )

);

registry.register(

    new ReleaseGateDashboardWidget(

        releaseHealthService

    )

);

const releaseAuditService =

new ReleaseAuditWidgetService(

    releaseHealthService

);


registry.register(

    new ReleaseAuditDashboardWidget(

        releaseAuditService

    )

);





const releaseControlService =

new ReleaseControlService(

    releaseHealthService,

    releaseAuditService

);



registry.register(

new ReleaseControlDashboardWidget(

    releaseControlService

)

);


const visualizationService =

        new VisualizationWidgetService(

            galaxyVisualization,

            universeRuntime,

            workspace

        );


    registry.register(

        new VisualizationDashboardWidget(

            visualizationService

        )

    );

    return registry;


    }


}




































































































