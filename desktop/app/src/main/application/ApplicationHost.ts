import type { ACKIOSRuntime } from "../../../../src/runtime/ACKIOSRuntime.js";

import { BrainHost } from "../BrainHost.js";
import { WorkspaceService } from "../WorkspaceService.js";
import { GalaxyService } from "../GalaxyService.js";
import { GalaxyHost } from "../GalaxyHost.js";
import { UniverseService } from "../UniverseService.js";
import { UniverseHost } from "../UniverseHost.js";
import { DesktopShell } from "../shell/DesktopShell.js";

export class ApplicationHost {

    private readonly shell =
        new DesktopShell();

    private readonly brain =
        new BrainHost();

    private readonly workspace =
        new WorkspaceService();

    private readonly galaxy:
        GalaxyService;

    private readonly galaxyHost:
        GalaxyHost;

    private readonly universe:
        UniverseService;

    private readonly universeHost:
        UniverseHost;

    public constructor(
        private readonly runtime: ACKIOSRuntime
    ) {

        this.galaxy =
            new GalaxyService(
                this.runtime
            );

        this.galaxyHost =
            new GalaxyHost(
                this.galaxy
            );
        this.universe =
            new UniverseService(
                this.runtime
            );

        this.universeHost =
            new UniverseHost(
                this.universe
            );

    }

    public async initialize(): Promise<void> {

        await this.shell.initialize();

        await this.brain.initialize();

        await this.workspace.initialize();

        await this.galaxyHost.initialize();

        await this.universeHost.initialize();

    }

    public async start(): Promise<void> {

        await this.brain.start();

        this.galaxyHost.start();

        this.universeHost.start();

    }

    public async stop(): Promise<void> {

        this.galaxyHost.stop();

        this.universeHost.stop();

        await this.brain.stop();

        await this.shell.shutdown();

    }

    public getBrain(): BrainHost {

        return this.brain;

    }

    public getUniverse(): UniverseHost {

        return this.universeHost;

    }

    public getGalaxy(): GalaxyHost {

        return this.galaxyHost;

    }

    public getState() {

        return {

            shell:
                this.shell.getState(),

            brain:
                this.brain.getState(),

            galaxy:
                this.galaxy.getState()

        };

    }

}

