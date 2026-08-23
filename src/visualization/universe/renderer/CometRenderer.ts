import type { CelestialObject } from "../model/CelestialObject.js";

export interface CometRenderObject {

    readonly id: string;

    readonly type: "comet";

    readonly position: {
        x:number;
        y:number;
        z:number;
    };

    readonly health: string;

    readonly severity?: string;

    readonly activity?: number;

    readonly pulse?: boolean;

    readonly role?: string;

    readonly trail: boolean;

}

export class CometRenderer {

    public render(
        object: CelestialObject
    ): CometRenderObject {

        return {

            id:
                object.id,

            type:
                "comet",

            position:
                object.position,

            health:
                object.health,

            severity:
                object.severity,

            activity:
                object.activity,

            pulse:
                object.pulse,

            role:
                object.role,

            trail:
                true

        };

    }

}