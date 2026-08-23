import { describe, expect, it } from "vitest";

import { ArchitectureParser } from "../ArchitectureParser.js";

describe("ArchitectureParser", () => {

    it("creates architecture model from source files", () => {

        const parser = new ArchitectureParser();

        const model = parser.parse([
            {
                path: "/src/index.ts",
                content: "export {};"
            }
        ]);

        expect(model.nodes).toHaveLength(1);
        expect(model.edges).toHaveLength(0);

    });

    it("creates dependency edges from imports", () => {

        const parser = new ArchitectureParser();

        const model = parser.parse(
            [
                {
                    path: "/src/index.ts",
                    content: 'import { Brain } from "./brain.js";'
                }
            ],
            [
                "/src/index.ts",
                "/src/brain.js"
            ]
        );

        expect(model.edges).toHaveLength(1);

        expect(model.edges[0]).toEqual({
            from: "/src/index.ts",
            to: "/src/brain.js",
            type: "import"
        });

    });

    it("preserves scanner directory nodes", () => {

        const parser = new ArchitectureParser();

        const model = parser.parse(
            [
                {
                    path: "/src/index.ts",
                    content: "export {};"
                }
            ],
            [
                "/src/index.ts"
            ],
            [
                {
                    name: "src",
                    path: "/src",
                    type: "directory"
                },
                {
                    name: "index.ts",
                    path: "/src/index.ts",
                    type: "file"
                }
            ]
        );

        expect(model.nodes).toHaveLength(2);

        expect(
            model.nodes.filter(
                node => node.type === "directory"
            )
        ).toHaveLength(1);

        expect(
            model.nodes.filter(
                node => node.type === "file"
            )
        ).toHaveLength(1);

    });

});
