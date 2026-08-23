import { describe, expect, test } from "vitest";

import { ACKIOSContext } from "../ACKIOSContext.js";
import { ACKIOSServiceRegistryBuilder } from "../services/ACKIOSServiceRegistryBuilder.js";

import { ArchitectureGraphProvider } from "../../architecture/ArchitectureGraphProvider.js";
import { GalaxyArchitectureProviderBridge } from "../../visualization/GalaxyArchitectureProviderBridge.js";
import { GalaxyVisualizationRuntime } from "../../visualization/galaxy/GalaxyVisualizationRuntime.js";
import { AckiosUniverseRuntime } from "../../visualization/universe/kernel/AckiosUniverseRuntime.js";

describe(
    "Universe + Galaxy Production Integration",
    () => {

        test(
            "boots both systems from one production DI context",
            async () => {

                const context =
                    new ACKIOSContext();

                new ACKIOSServiceRegistryBuilder().register(
                    context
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

                const universeRuntime =
                    context.services.resolve<AckiosUniverseRuntime>(
                        "universeRuntime"
                    );

                expect(provider).toBeDefined();
                expect(bridge).toBeDefined();
                expect(galaxy).toBeDefined();
                expect(universeRuntime).toBeDefined();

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

                const graph =
                    await provider.getGraph(
                        process.cwd()
                    );

                expect(graph).toBeDefined();

                expect(
                    graph.nodes.length
                ).toBeGreaterThan(0);

                const galaxyGraph =
                    await bridge.getGalaxyArchitectureGraph(
                        process.cwd()
                    );

                expect(galaxyGraph).toBe(
                    graph
                );

                const galaxyNodes =
                    bridge.mapToGalaxyNodes(
                        galaxyGraph
                    );

                const galaxyEdges =
                    bridge.mapToGalaxyEdges(
                        galaxyGraph
                    );

                expect(
                    galaxyNodes.length
                ).toBeGreaterThan(0);

                expect(
                    Array.isArray(galaxyEdges)
                ).toBe(true);

                galaxy.startRendering();

                expect(
                    galaxy.isRendering()
                ).toBe(true);

                await galaxy.loadArchitecture(
                    process.cwd()
                );

                const galaxyScene =
                    galaxy.sceneRuntime.getScene();

                expect(
                    galaxyScene
                ).toBeDefined();

                expect(
                    galaxyScene!.nodes.length
                ).toBeGreaterThan(0);

                const universe =
                    await universeRuntime.createProjectUniverse(
                        process.cwd()
                    );

                expect(
                    universe
                ).toBeDefined();

                expect(
                    universe.id
                ).toBe(
                    "ackios"
                );

                expect(
                    universe.name
                ).toBe(
                    "ackios"
                );

                const universeResult =
                    universeRuntime.update(
                        universe
                    );

                expect(
                    universeResult.running
                ).toBe(true);

                expect(
                    universeResult.frame
                ).toBeGreaterThan(0);

                expect(
                    universeResult.objects.length
                ).toBeGreaterThan(0);

                const frame =
                    galaxy.getCurrentFrame();

                expect(
                    frame
                ).toBeDefined();

                expect(
                    frame!.scene
                ).toBe(
                    galaxyScene
                );

                expect(
                    frame!.visualScene
                ).toBeDefined();

                galaxy.stopRendering();

                expect(
                    galaxy.isRendering()
                ).toBe(false);

            },
            15000
        );

    }
);
