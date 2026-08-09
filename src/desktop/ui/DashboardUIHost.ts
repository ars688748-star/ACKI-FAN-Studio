import type { DashboardWindowBridge } from "../DashboardWindowBridge.js";

export class DashboardUIHost {

public constructor(
    private readonly dashboard:
        DashboardWindowBridge
){}


public async render(){

    const data =
        await this.dashboard.load();


    return {

        title:
            "ACKIOS",

        widgets:
            data.widgets,

        status:
            "ready"

    };

}

}
