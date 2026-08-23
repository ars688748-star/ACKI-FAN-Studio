import type { UniverseRenderObject } from "../renderer/UniverseRenderer.js";

export interface UniverseRenderContext {

    readonly objects:
        UniverseRenderObject[];

    readonly timestamp:
        Date;

}