import type { IntelligenceSnapshotService } from "../../../intelligence/snapshot/IntelligenceSnapshotService.js";
import type { Workspace } from "../../../workspace/Workspace.js";


export class IntelligenceWidgetService {


public constructor(

    private readonly intelligence: IntelligenceSnapshotService,

    private readonly workspace: Workspace

){}



public async getWidget(){


    let state;

try {

state = this.workspace.getState();

}
catch {

return undefined;

}

const snapshot =

await this.intelligence.analyze(

    state.project.root

);


const report = snapshot.report;



    return {

        runtime:

            "active",


        engine:

            "ProjectIntelligenceEngine",


        status:

            "ready",


        workspace:

            state.project,


        summary:

            report.summary,


        architecture:

            report.architecture,


        dependencies:

            report.dependencies,


        technologies:

            report.technologies,


        risks:

            report.risks

    };


}

}










