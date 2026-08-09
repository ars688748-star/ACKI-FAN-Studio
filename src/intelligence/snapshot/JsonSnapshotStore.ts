import type { IntelligenceSnapshotStore } from "./IntelligenceSnapshotStore.js";
import type { IntelligenceSnapshot } from "./IntelligenceSnapshot.js";

import fs from "node:fs/promises";
import path from "node:path";


export class JsonSnapshotStore
implements IntelligenceSnapshotStore {



private readonly file =

    path.resolve(
        ".ackios",
        "intelligence-history.json"
    );



private async read():

Promise<IntelligenceSnapshot[]> {


    try {

        const data =

            await fs.readFile(
                this.file,
                "utf-8"
            );


        return JSON.parse(data);


    }

    catch {

        return [];

    }

}



public async save(
    snapshot: IntelligenceSnapshot
): Promise<void> {


    const history =
        await this.read();



    history.push(snapshot);



    await fs.mkdir(
        path.dirname(this.file),
        {
            recursive:true
        }
    );



    await fs.writeFile(

        this.file,

        JSON.stringify(
            history,
            null,
            2
        )

    );


}



public async latest(
    projectRoot:string
)
: Promise<IntelligenceSnapshot | null>{


    const items =
        await this.history(projectRoot);



    return items.length
        ? items[items.length - 1]
        : null;


}



public async history(
    projectRoot:string
)
: Promise<IntelligenceSnapshot[]> {


    const items =
        await this.read();



    return items.filter(

        x =>
            x.projectRoot === projectRoot

    );


}


}
