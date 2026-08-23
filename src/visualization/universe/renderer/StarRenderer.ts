import type { CelestialObject } from "../model/CelestialObject.js";

export interface StarRenderObject {

    readonly id: string;

    readonly type: "star";

    readonly position: {
        x:number;
        y:number;
        z:number;
    };

    readonly scale: number;

    readonly glow: boolean;

    readonly health: string;

    readonly severity?: string;

    readonly activity?: number;

    readonly pulse?: boolean;

    readonly role?: string;

}

export class StarRenderer {

    public render(
        object: CelestialObject
    ): StarRenderObject {

        return {

            id:
                object.id,

            type:
                "star",

            position:
                object.position,

            scale:
                Math.max(
                    object.importance,
                    1
                ),

            glow:
                true,

            health:
                object.health,

            severity:
                object.severity,

            activity:
                object.activity,

            pulse:
                object.pulse,

            role:
                object.role

        };

    }

}