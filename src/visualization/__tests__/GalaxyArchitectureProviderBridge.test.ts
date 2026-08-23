import { describe, expect, test } from "vitest";

import { GalaxyArchitectureProviderBridge } from "../GalaxyArchitectureProviderBridge.js";
import { ArchitectureGraphProvider } from "../../architecture/ArchitectureGraphProvider.js";
import { ArchitecturePipeline } from "../../architecture/pipeline/ArchitecturePipeline.js";


describe(
    "GalaxyArchitectureProviderBridge",
    () => {


        test(
            "should map architecture graph to galaxy data",
            async () => {


                const pipeline =
                    new ArchitecturePipeline();

                const provider =
                    new ArchitectureGraphProvider(
                        pipeline
                    );

                const bridge =
                    new GalaxyArchitectureProviderBridge(
                        provider
                    );


                const graph =
                    await bridge.getGalaxyArchitectureGraph(
                        "."
                    );


                const nodes =
                    bridge.mapToGalaxyNodes(
                        graph
                    );


                const edges =
                    bridge.mapToGalaxyEdges(
                        graph
                    );


                expect(
                    graph
                ).toBeDefined();


                expect(
                    nodes
                ).toBeDefined();


                expect(
                    edges
                ).toBeDefined();


                expect(
                    Array.isArray(nodes)
                ).toBe(true);


                expect(
                    Array.isArray(edges)
                ).toBe(true);


            }
        );


    }
);
