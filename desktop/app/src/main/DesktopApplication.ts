import { ApplicationHost } from "./application/ApplicationHost.js";
import { ACKIOSRuntimeBuilder } from "../../../../src/runtime/ACKIOSRuntimeBuilder.js";
import type { ACKIOSRuntime } from "../../../../src/runtime/ACKIOSRuntime.js";

export class DesktopApplication {

    private readonly runtime: ACKIOSRuntime =
        new ACKIOSRuntimeBuilder().build();

    private readonly application =
        new ApplicationHost(this.runtime);

    public async initialize(): Promise<void> {

        await this.runtime.initialize();

        await this.application.initialize();

    }

    public async start(): Promise<void> {

        await this.runtime.start();

        await this.application.start();

    }

    public async stop(): Promise<void> {

        await this.application.stop();

        await this.runtime.stop();

    }

    public getApplicationHost(): ApplicationHost {

        return this.application;

    }

    public getRuntime(): ACKIOSRuntime {

        return this.runtime;

    }

    public getStatus() {

        return this.runtime.getStatus();

    }

}
