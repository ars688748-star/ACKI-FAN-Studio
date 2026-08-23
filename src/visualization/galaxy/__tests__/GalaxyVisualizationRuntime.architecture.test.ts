import { describe, expect, test } from "vitest";

import { GalaxyVisualizationRuntime } from "../GalaxyVisualizationRuntime.js";
import { GalaxyArchitectureProviderBridge } from "../../GalaxyArchitectureProviderBridge.js";


describe(
    "GalaxyVisualizationRuntime architecture",
    () => {


        test(
            "loads architecture into galaxy scene",
            async () => {


                const architectureBridge =
                    new GalaxyArchitectureProviderBridge(
                        {} as any
                    );

                architectureBridge.getGalaxyArchitectureGraph =
                    async () => ({

                        nodes: [

                            {

                                name: "Brain",

                                path: "src/brain",

                                type: "directory"

                            }

                        ],

                        edges: []

                    } as any);



                const galaxy =
                    new GalaxyVisualizationRuntime(
                        architectureBridge
                    );

                await galaxy.loadArchitecture(
                    "mock"
                );



                const visualScene =
                    galaxy.sceneRuntime.render();



                expect(
                    visualScene
                ).toBeDefined();



                expect(
                    visualScene?.nodes.length
                ).toBe(
                    1
                );


            }
        );


    }
);