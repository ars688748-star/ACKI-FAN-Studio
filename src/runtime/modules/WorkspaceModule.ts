import { IRuntimeModule } from "../IRuntimeModule.js";
import { ACKIOSContext } from "../ACKIOSContext.js";

import { Workspace } from "../../workspace/Workspace.js";
import { ProjectScanner } from "../../scanner/ProjectScanner.js";


export class WorkspaceModule implements IRuntimeModule {


private context!: ACKIOSContext;


public async initialize(
    context: ACKIOSContext
): Promise<void> {

    this.context = context;

}


public async start(): Promise<void> {


    const workspace =

        this.context.services.resolve<Workspace>(
            "workspace"
        );


    const scanner =

        new ProjectScanner();


    workspace.setState(

        scanner.scan(
            process.cwd()
        )

    );


}


public async stop(): Promise<void> {}


public async dispose(): Promise<void> {}


}
