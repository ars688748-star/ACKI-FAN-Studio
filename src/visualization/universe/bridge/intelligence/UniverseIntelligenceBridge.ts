import type { CelestialObject } from "../../model/CelestialObject.js";

import { CelestialObjectFactory } from "../../intelligence/CelestialObjectFactory.js";

export interface UniverseIntelligenceSource {

    id: string;

    name: string;

    type: CelestialObject["type"];

    role?: CelestialObject["role"];

    parentId?: string;

    score?: number;

    severity?: CelestialObject["severity"];

    orbitRadius?: number;

    orbitAngle?: number;

    orbitInclination?: number;

    orbitAscendingNode?: number;

    orbitEccentricity?: number;

}

export class UniverseIntelligenceBridge {

    private readonly factory =
        new CelestialObjectFactory();

    public createObjects(
        sources: UniverseIntelligenceSource[]
    ): CelestialObject[] {

        return sources.map(
            source =>
                this.factory.create(
                    source.id,
                    source.name,
                    source.type,
                    source.score,
                    {
                        role: source.role,
                        parentId: source.parentId,
                        severity: source.severity,
                        orbitRadius: source.orbitRadius,
                        orbitAngle: source.orbitAngle,
                        orbitInclination:
                            source.orbitInclination,
                        orbitAscendingNode:
                            source.orbitAscendingNode,
                        orbitEccentricity:
                            source.orbitEccentricity
                    }
                )
        );

    }

}