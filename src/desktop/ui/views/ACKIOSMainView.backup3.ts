import type { DashboardUIHost } from "../DashboardUIHost.js";


export class ACKIOSMainView {


public constructor(
    private readonly ui:
        DashboardUIHost
){}



public async render(){

    const dashboard =
        await this.ui.render();



    const widgets =
        dashboard.widgets;



    const visualization =
        widgets.find(
            widget =>
                widget.id === "visualization"
        );



    const brain =
        widgets.find(
            widget =>
                widget.id === "brain"
        );



    const health =
        widgets.find(
            widget =>
                widget.id === "health"
        );



    return {


        application:
            "ACKIOS",


        status:
            "ready",



        system: {

            runtime:
                "running",


            brain:
                brain ? "online" : "unknown",


            health:
                health ? "online" : "unknown"

        },



        visualization: {

            galaxy:
                visualization?.data,

            universe:
                visualization?.data?.universe

        },


        widgets:
            widgets.map(

                widget => ({

                    id:
                        widget.id,


                    title:
                        widget.title

                })

            )

    };

}


}

