import type { GalaxyRenderContext } from "../../../visualization/galaxy/rendering/GalaxyRenderContext.js";

import type { GalaxyStatusModel } from "./GalaxyStatusModel.js";


export class GalaxyStatusMapper {


public static map(

    context:
        GalaxyRenderContext

): GalaxyStatusModel {


    return {

        rendering:
            true,


        nodes:
            context.scene.nodes.length,


        edges:
            context.scene.edges.length,


        frame:
            context.frame,


        timestamp:
            context.timestamp,


        camera: {

            zoom:
                context.camera.zoom,


            position: {

                x:
                    context.camera.position.x,


                y:
                    context.camera.position.y,


                z:
                    context.camera.position.z

            }

        }

    };

}


}
