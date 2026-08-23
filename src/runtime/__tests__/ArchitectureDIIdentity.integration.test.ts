import { describe, expect, test } from "vitest";

import { ACKIOSContext } from "../ACKIOSContext.js";
import { ACKIOSServiceRegistryBuilder } from "../services/ACKIOSServiceRegistryBuilder.js";

import { ArchitecturePipeline } from "../../architecture/pipeline/ArchitecturePipeline.js";
import { ArchitectureAnalysisEngine } from "../../architecture/ArchitectureAnalysisEngine.js";
import { ArchitectureGraphProvider } from "../../architecture/ArchitectureGraphProvider.js";
import { GalaxyArchitectureProviderBridge } from "../../visualization/GalaxyArchitectureProviderBridge.js";
import { GalaxyVisualizationRuntime } from "../../visualization/galaxy/GalaxyVisualizationRuntime.js";

describe(
    "Architecture DI identity",
    () => {

        test(
            "uses one shared ArchitecturePipeline across architecture services",
            () => {

                const context =
                    new ACKIOSContext();

                new ACKIOSServiceRegistryBuilder().register(
                    context
                );

                const pipeline =
                    context.services.resolve<ArchitecturePipeline>(
                        "architecturePipeline"
                    );

                const engine =
                    context.services.resolve<ArchitectureAnalysisEngine>(
                        "architectureEngine"
                    );

                const provider =
                    context.services.resolve<ArchitectureGraphProvider>(
                        "architectureGraphProvider"
                    );

                const bridge =
                    context.services.resolve<GalaxyArchitectureProviderBridge>(
                        "galaxyArchitectureBridge"
                    );

                const galaxy =
                    context.services.resolve<GalaxyVisualizationRuntime>(
                        "galaxyVisualization"
                    );

                expect(
                    pipeline
                ).toBeDefined();

                expect(
                    engine
                ).toBeDefined();

                expect(
                    provider
                ).toBeDefined();

                expect(
                    bridge
                ).toBeDefined();

                expect(
                    galaxy
                ).toBeDefined();

                expect(
                    (engine as any).pipeline
                ).toBe(
                    pipeline
                );

                expect(
                    (provider as any).pipeline
                ).toBe(
                    pipeline
                );

                expect(
                    (bridge as any).provider
                ).toBe(
                    provider
                );

                expect(
                    galaxy.architectureBridge
                ).toBe(
                    bridge
                );

            }
        );

    }
);
