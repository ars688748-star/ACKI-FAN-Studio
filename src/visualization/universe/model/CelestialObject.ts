import type { HealthState } from "./HealthState.js";

export type CelestialObjectType =
    | "star"
    | "planet"
    | "moon"
    | "satellite"
    | "comet";

export type CelestialObjectRole =
    | "core"
    | "subsystem"
    | "module"
    | "infrastructure"
    | "technical-debt"
    | "event";

export type CelestialObjectSeverity =
    | "low"
    | "medium"
    | "high"
    | "critical";

export interface CelestialObject {

    readonly id: string;

    readonly name: string;

    readonly type: CelestialObjectType;

    readonly role?: CelestialObjectRole;

    readonly parentId?: string;

    readonly importance: number;

    readonly health: HealthState;

    readonly severity?: CelestialObjectSeverity;

    readonly orbit?: {
        radius: number;
        angle: number;
        inclination?: number;
        ascendingNode?: number;
        eccentricity?: number;
    };

    readonly position: {
        x: number;
        y: number;
        z: number;
    };

    readonly activity?: number;

    readonly pulse?: boolean;

    readonly trail?: boolean;

}