import type { GalaxyVisualizationRuntime } from "../../../visualization/galaxy/GalaxyVisualizationRuntime.js";
import type { AckiosUniverseRuntime } from "../../../visualization/universe/kernel/AckiosUniverseRuntime.js";

export class VisualizationWidgetService {

    public constructor(

        private readonly galaxy:
            GalaxyVisualizationRuntime,

        private readonly universe:
            AckiosUniverseRuntime

    ) {}


    public getWidget(){

        return {

            galaxy: {

                rendering:
                    this.galaxy.isRendering(),

                viewport:
                    this.galaxy.getViewport(),

                frame:
                    this.galaxy.getCurrentFrame()

            },


            universe: {

                status:
                    "active"

            }

        };

    }

}





