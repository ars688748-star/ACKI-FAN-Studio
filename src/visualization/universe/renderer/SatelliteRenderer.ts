import type { CelestialObject } from "../model/CelestialObject.js";

export interface SatelliteRenderObject {

    readonly id: string;

    readonly type: "satellite";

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

    readonly parentId?: string;

}

export class SatelliteRenderer {

    public render(
        object: CelestialObject
    ): SatelliteRenderObject {

        return {

            id:
                object.id,

            type:
                "satellite",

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

            parentId:
                object.parentId

        };

    }

}