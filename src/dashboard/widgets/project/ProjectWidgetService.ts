import type { Workspace } from "../../../workspace/Workspace.js";
import type { ProjectWidgetModel } from "./ProjectWidgetModel.js";
import type { HealthEngine } from "../../../health/HealthEngine.js";
import type { IntelligenceSnapshotService } from "../../../intelligence/snapshot/IntelligenceSnapshotService.js";
import type { ArchitectureGraphProvider } from "../../../architecture/ArchitectureGraphProvider.js";
import type { ArchitectureRecommendationService } from "../../../intelligence/recommendation/ArchitectureRecommendationService.js";
import type { ArchitectureFixService } from "../../../intelligence/fix/ArchitectureFixService.js";


export class ProjectWidgetService {


public constructor(

private readonly workspace:
Workspace,

private readonly health:
HealthEngine,

private readonly intelligence:
IntelligenceSnapshotService,

private readonly architecture:
ArchitectureGraphProvider,

private readonly architectureRecommendations:
ArchitectureRecommendationService,

private readonly architectureFix:
ArchitectureFixService

){}



public async getWidget():

Promise<ProjectWidgetModel | undefined> {


if(!this.workspace)
{
return undefined;
}


let state;

try {

state = this.workspace.getState();

}

catch {

return undefined;

}


const architecture =
await this.architecture.getContext(
state.project.root
);

const fixes =
this.architectureFix.create(
    architecture.violations ?? []
);

const graph =
architecture.graph;

const healthResults =
await this.health.execute();


const snapshot =
await this.intelligence.analyze(
    state.project.root
);



return {


title:
"Project",


project: {

name:
    state.project.name,

version:
    state.project.version,

root:
    state.project.root

},


environment: {

platform:
    state.environment.platform,

nodeVersion:
    state.environment.nodeVersion

},


git: {

branch:
    state.git.branch,

commit:
    state.git.commit

},


framework: {

typescript:
    state.framework.typescript,

electron:
    state.framework.electron,

react:
    state.framework.react

},



architecture: {

files:
architecture.paths?.filter(
    path => path.endsWith(".ts")
).length ?? 0,

modules:
architecture.metrics?.modules ?? 0,

nodes:
graph?.nodes.length ?? 0,

edges:
graph?.edges.length ?? 0

},

architectureFixes:
fixes,

complexity: {

dependencies:
architecture.metrics?.totalDependencies ?? 0,

coupling:
architecture.metrics?.averageCoupling ?? 0,

architectureHealth: {

violations:
architecture.violations?.length ?? 0,

status:
(architecture.violations?.length ?? 0) === 0
? "OK"
: "WARNING",

details:
architecture.violations?.map(
violation => ({

rule:
violation.rule,

message:
violation.message,

source:
violation.source,

target:
violation.target

})
) ?? []

}

},

dependencies: {

production:
    state.dependencies.production.length,

development:
    state.dependencies.development.length

},


health: {

build:
    healthResults.some(
        result =>
        result.status === "ERROR"
    )
    ? "ERROR"
    : "OK",

tests:
    `${healthResults.length} checks`

},


recommendations:

[
...snapshot.report.risks.risks.map(
risk =>
risk.description
),

...this.architectureRecommendations.create(
architecture.violations ?? []
)

]

};


}


}





























