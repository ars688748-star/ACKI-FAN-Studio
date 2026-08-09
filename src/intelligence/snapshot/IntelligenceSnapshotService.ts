import type { ProjectIntelligenceEngine } from "../ProjectIntelligenceEngine.js";
import type { IntelligenceSnapshotStore } from "./IntelligenceSnapshotStore.js";
import type { IntelligenceSnapshot } from "./IntelligenceSnapshot.js";


export class IntelligenceSnapshotService {



public constructor(

    private readonly engine:
        ProjectIntelligenceEngine,


    private readonly store:
        IntelligenceSnapshotStore

){}



public async analyze(

    projectRoot:string

){


    const report =

        await this.engine.analyze(
            projectRoot
        );



    const snapshot:
        IntelligenceSnapshot = {


        id:
            crypto.randomUUID(),


        createdAt:
            new Date().toISOString(),


        projectRoot,


        report

    };



    await this.store.save(
        snapshot
    );



    return snapshot;


}



public history(
    projectRoot:string
){

    return this.store.history(
        projectRoot
    );

}



}
