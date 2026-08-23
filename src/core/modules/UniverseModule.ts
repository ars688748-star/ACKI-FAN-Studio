import { IServiceModule } from "./IServiceModule.js";
import { ServiceContainer } from "../ServiceContainer.js";

import { HealthEngine } from "../../health/HealthEngine.js";

import { HealthEngineUniverseAdapter } from "../../visualization/universe/bridge/intelligence/sources/HealthEngineUniverseAdapter.js";

import { AckiosUniverseRuntime } from "../../visualization/universe/kernel/AckiosUniverseRuntime.js";

import type { ProjectIntelligenceEngine } from "../../intelligence/ProjectIntelligenceEngine.js";


export class UniverseModule implements IServiceModule {


    public register(

        container: ServiceContainer

    ): void {


        const healthEngine =

            container.resolve<HealthEngine>(

                "healthEngine"

            );


        const healthAdapter =

            new HealthEngineUniverseAdapter(

                healthEngine

            );


        container.register(

            "universeHealthAdapter",

            healthAdapter

        );


        const projectIntelligence =

            container.resolve<ProjectIntelligenceEngine>(

                "projectIntelligence"

            );


        container.register(

            "universeRuntime",

            new AckiosUniverseRuntime(

                projectIntelligence,

                healthAdapter

            )

        );


    }


}