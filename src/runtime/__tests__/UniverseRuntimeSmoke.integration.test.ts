import { describe, expect, test } from "vitest";

import { ACKIOSContext } from "../ACKIOSContext.js";
import { ACKIOSServiceRegistryBuilder } from "../services/ACKIOSServiceRegistryBuilder.js";

import { GalaxyVisualizationRuntime } from "../../visualization/galaxy/GalaxyVisualizationRuntime.js";
import { ArchitectureGraphProvider } from "../../architecture/ArchitectureGraphProvider.js";

describe(
    "Universe Runtime Smoke",
    () => {

        test(
            "boots universe through production DI and loads real architecture",
            async () => {

                const context =
                    new ACKIOSContext();

                new ACKIOSServiceRegistryBuilder().register(
                    context
                );

                const galaxy =
                    context.services.resolve<GalaxyVisualizationRuntime>(
                        "galaxyVisualization"
                    );

                const provider =
                    context.services.resolve<ArchitectureGraphProvider>(
                        "architectureGraphProvider"
                    );

                expect(galaxy).toBeDefined();
                expect(provider).toBeDefined();

                galaxy.startRendering();

                expect(
                    galaxy.isRendering()
                ).toBe(true);

                await galaxy.loadArchitecture(
                    process.cwd()
                );

                const scene =
                    galaxy.sceneRuntime.getScene();

                expect(scene).toBeDefined();

                expect(
                    scene!.nodes.length
                ).toBeGreaterThan(0);

                const frame =
                    galaxy.getCurrentFrame();

                expect(frame).toBeDefined();

                expect(
                    frame!.scene
                ).toBe(
                    scene
                );

                expect(
                    frame!.scene.nodes.length
                ).toBeGreaterThan(0);

                expect(
                    frame!.visualScene
                ).toBeDefined();

                expect(
                    frame!.camera
                ).toBeDefined();

                expect(
                    frame!.timestamp
                ).toBeGreaterThan(0);

                galaxy.stopRendering();

                expect(
                    galaxy.isRendering()
                ).toBe(false);

                expect(
                    provider
                ).toBe(
                    (galaxy.architectureBridge as any).provider
                );

            }
        );

    }
);
