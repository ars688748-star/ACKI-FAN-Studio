import type { WorkspaceState } from "../../../types/WorkspaceState.js";
import type { WorkspaceStatusModel } from "./WorkspaceStatusModel.js";


export class WorkspaceStatusMapper {


public static map(

    state:
        WorkspaceState

): WorkspaceStatusModel {


return {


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

}


};


}


}
