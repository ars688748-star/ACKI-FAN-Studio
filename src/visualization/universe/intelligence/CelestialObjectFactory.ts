import type { CelestialObject } from "../model/CelestialObject.js";

import { HealthStateMapper } from "./HealthStateMapper.js";

export interface CelestialObjectFactoryOptions {

    role?: CelestialObject["role"];

    parentId?: string;

    severity?: CelestialObject["severity"];

    orbitRadius?: number;

    orbitAngle?: number;

    orbitInclination?: number;

    orbitAscendingNode?: number;

    orbitEccentricity?: number;

}

export class CelestialObjectFactory {

    private readonly healthMapper =
        new HealthStateMapper();

    public create(
        id: string,
        name: string,
        type: CelestialObject["type"],
        score?: number,
        options: CelestialObjectFactoryOptions = {}
    ): CelestialObject {

        const health =
            options.severity === "critical"
                ? "critical"
                : this.healthMapper.map(score);

        const hasOrbit =
            options.orbitRadius !== undefined;

        return {

            id,

            name,

            type,

            role:
                options.role,

            parentId:
                options.parentId,

            importance:
                type === "star"
                    ? 10
                    : type === "planet"
                        ? 4
                        : type === "moon"
                            ? 1.5
                            : type === "comet"
                                ? 2
                                : 1,

            health,

            severity:
                options.severity,

            orbit:
                hasOrbit
                    ? {
                        radius:
                            options.orbitRadius!,
                        angle:
                            options.orbitAngle ?? 0,

                        inclination:
                            options.orbitInclination,

                        ascendingNode:
                            options.orbitAscendingNode,

                        eccentricity:
                            options.orbitEccentricity
                    }
                    : undefined,

            position: {
                x: 0,
                y: 0,
                z: 0
            },

            activity:
                score !== undefined
                    ? Math.max(
                        0,
                        Math.min(
                            1,
                            score / 100
                        )
                    )
                    : 0,

            pulse:
                health === "critical",

            trail:
                type === "comet"

        };

    }

}