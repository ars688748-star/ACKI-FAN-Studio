import { UniverseKernelFactory } from "./UniverseKernelFactory.js";

import { UniverseFactory } from "../intelligence/UniverseFactory.js";

import type { Universe } from "../model/Universe.js";

import type { ProjectIntelligenceEngine } from "../../../intelligence/ProjectIntelligenceEngine.js";

import type { HealthEngineUniverseAdapter } from "../bridge/intelligence/sources/HealthEngineUniverseAdapter.js";

export class AckiosUniverseRuntime {

    private readonly kernel =
        UniverseKernelFactory.create();

    private readonly universeFactory =
        new UniverseFactory();

    public constructor(
        private readonly intelligence:
            ProjectIntelligenceEngine,

        private readonly healthAdapter:
            HealthEngineUniverseAdapter
    ) {}

    public async createUniverse():
        Promise<Universe> {

        const runtimeState =
            await this.healthAdapter.collect();

        return this.universeFactory.create(
            "ackios",
            "ACKIOS Living System",
            runtimeState
        );

    }

    public async createProjectUniverse(
        projectRoot: string
    ): Promise<Universe> {

        const report =
            await this.intelligence.analyze(
                projectRoot
            );

        return this.universeFactory.create(
            report.project.id,
            report.project.name,
            undefined,
            report
        );

    }

    public update(
        universe: Universe
    ) {

        return this.kernel.update(
            universe
        );

    }

}