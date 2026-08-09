import type { GalaxyStatusModel } from "./GalaxyStatusModel.js";
import type { PluginStatusModel } from "./PluginStatusModel.js";
import type { WorkspaceStatusModel } from "./WorkspaceStatusModel.js";


export interface ACKIOSMainViewModel {


application:

    string;



status:

    string;



system: {

    runtime:
        string;

    brain:
        string;

    health:
        string;

};



visualization: {

    galaxy:
        GalaxyStatusModel | undefined;


    universe:
        unknown;

};


plugins:

    PluginStatusModel | undefined;


workspace:

    WorkspaceStatusModel | undefined;



widgets: {

    id:
        string;


    title:
        string;

}[];

}




