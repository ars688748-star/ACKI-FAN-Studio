import { describe, expect, it } from "vitest";
import { ACKIOSRuntimeBuilder } from "../../../../src/runtime/ACKIOSRuntimeBuilder.js";
import { UniverseService } from "./UniverseService.js";

describe("UniverseService", () => {

    it("resolves the production universe runtime and loads a project", async () => {

        const runtime =
            new ACKIOSRuntimeBuilder().build();

        const service =
            new UniverseService(runtime);

        await service.loadProject(
            process.cwd()
        );

        const universe =
            service.getUniverse();

        expect(universe).toBeDefined();
        expect(universe?.id).toBe("ackios");
        expect(universe?.name).toBeDefined();

        const state =
            service.getState();

        expect(state.active).toBe(true);
        expect(state.project).toBe(process.cwd());
        expect(state.objects).toBeGreaterThanOrEqual(0);

    });

    it("refreshes the currently loaded project", async () => {

        const runtime =
            new ACKIOSRuntimeBuilder().build();

        const service =
            new UniverseService(runtime);

        await service.loadProject(
            process.cwd()
        );

        const before =
            service.getUniverse();

        const after =
            await service.refreshProject();

        expect(before).toBeDefined();
        expect(after).toBeDefined();
        expect(after?.id).toBe("ackios");

        const state =
            service.getState();

        expect(state.active).toBe(true);
        expect(state.project).toBe(process.cwd());

    });

    it("updates the active project universe", async () => {

        const runtime =
            new ACKIOSRuntimeBuilder().build();

        const service =
            new UniverseService(runtime);

        await service.loadProject(
            process.cwd()
        );

        const result =
            service.update();

        expect(result).toBeDefined();
        expect(result?.universe).toBeDefined();
        expect(result?.universe.id).toBe("ackios");

        expect(
            service.getUniverse()
        ).toBe(result?.universe);

    });

});
