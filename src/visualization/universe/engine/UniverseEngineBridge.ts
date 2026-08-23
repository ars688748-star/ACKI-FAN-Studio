import type { UniverseRenderObject } from "../renderer/UniverseRenderer.js";

import { UniverseVisualEngine } from "./UniverseVisualEngine.js";

export class UniverseEngineBridge {

    public constructor(
        private readonly engine:
            UniverseVisualEngine
    ) {}

    public update(
        objects: UniverseRenderObject[]
    ) {

        return this.engine.render({

            objects,

            timestamp:
                new Date()

        });

    }

}