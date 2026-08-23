import type { GalaxyScene } from "../model/GalaxyScene.js";
import type { GalaxyVisualScene } from "../renderer/GalaxyVisualScene.js";

import { GalaxyLayoutEngine } from "../layout/GalaxyLayoutEngine.js";
import { GalaxySceneRenderer } from "../renderer/GalaxySceneRenderer.js";


export class GalaxySceneRuntime {


    private scene?: GalaxyScene;

    private visualScene?: GalaxyVisualScene;


    private readonly layout =
        new GalaxyLayoutEngine();



    private readonly renderer =
        new GalaxySceneRenderer();



    public load(
        scene: GalaxyScene
    ): void {

        this.scene = scene;

        const nodes =
            this.layout.layout(
                scene
            );

        this.visualScene =
            this.renderer.render(
                nodes,
                scene.edges
            );

    }



    public getScene(): GalaxyScene | undefined {

    return this.scene;

}


public render():
        GalaxyVisualScene | undefined {

        return this.visualScene;

    }


}