import type { Universe } from "../model/Universe.js";
import { UniverseSpatialLayout } from "../spatial/UniverseSpatialLayout.js";

import { UniverseIntelligenceBridge } from "../bridge/intelligence/UniverseIntelligenceBridge.js";

import { ACKIOSIntelligenceSource } from "../bridge/intelligence/sources/ACKIOSIntelligenceSource.js";

import {
    UniverseRuntimeIntelligenceAdapter
} from "../bridge/intelligence/UniverseRuntimeIntelligenceAdapter.js";

import {
    RiskUniverseAdapter
} from "../bridge/intelligence/RiskUniverseAdapter.js";

import {
    ProjectIntelligenceUniverseAdapter
} from "../bridge/intelligence/ProjectIntelligenceUniverseAdapter.js";

import type {
    ACKIOSRuntimeState
} from "../bridge/intelligence/sources/ACKIOSRuntimeIntelligenceSource.js";

import type {
    ProjectIntelligenceReport
} from "../../../intelligence/ProjectIntelligenceReport.js";

export class UniverseFactory {

    private readonly intelligenceBridge =
        new UniverseIntelligenceBridge();

    private readonly source =
        new ACKIOSIntelligenceSource();

    private readonly runtimeAdapter =
        new UniverseRuntimeIntelligenceAdapter();

    private readonly riskAdapter =
        new RiskUniverseAdapter();

    private readonly projectIntelligenceAdapter =
        new ProjectIntelligenceUniverseAdapter();

    private readonly spatialLayout =
        new UniverseSpatialLayout();



    public create(
        id: string,
        name: string,
        runtimeState?: ACKIOSRuntimeState,
        intelligenceReport?: ProjectIntelligenceReport
    ): Universe {

        const baseSources =
            runtimeState
                ? this.runtimeAdapter.collect(
                    runtimeState
                )
                : this.source.collect();

        const projectIntelligenceSources =
            intelligenceReport
                ? this.projectIntelligenceAdapter.collect(
                    intelligenceReport
                )
                : [];

        const riskSources =
            intelligenceReport
                ? this.riskAdapter.collect(
                    intelligenceReport
                )
                : [];

        const sources = [
            ...baseSources,
            ...projectIntelligenceSources,
            ...riskSources
        ];

        const objects =
            this.intelligenceBridge.createObjects(
                sources
            );

        const laidOutObjects =
            this.spatialLayout.apply(
                objects
            );

        return {
            id,
            name,
            objects:
            laidOutObjects,
        createdAt:
                new Date()
        };

    }

}