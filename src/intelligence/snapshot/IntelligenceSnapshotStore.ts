import type { IntelligenceSnapshot } from "./IntelligenceSnapshot.js";


export interface IntelligenceSnapshotStore {


    save(
        snapshot: IntelligenceSnapshot
    ): Promise<void>;



    latest(
        projectRoot: string
    ): Promise<IntelligenceSnapshot | null>;



    history(
        projectRoot: string
    ): Promise<IntelligenceSnapshot[]>;


}
