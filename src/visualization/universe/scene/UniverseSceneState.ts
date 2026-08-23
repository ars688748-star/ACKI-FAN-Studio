import type { UniverseRenderObject } from "../renderer/UniverseRenderer.js";

import type { Universe } from "../model/Universe.js";

export interface UniverseSceneState {

    readonly universe:
        Universe;

    readonly renderedObjects:
        UniverseRenderObject[];

    readonly updatedAt:
        Date;

}
