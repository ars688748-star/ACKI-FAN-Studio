import type { ACKIOSRuntime } from "../../../src/runtime/ACKIOSRuntime.js";
import type { AckiosUniverseRuntime } from "../../../src/visualization/universe/kernel/AckiosUniverseRuntime.js";

export class UniverseService {

    private readonly universe:
        AckiosUniverseRuntime;

    private currentProject:
        string | null = null;

    private currentUniverse:
        Awaited<
            ReturnType<
                AckiosUniverseRuntime["createProjectUniverse"]
            >
        > | null = null;

    public constructor(
        runtime: ACKIOSRuntime
    ) {

        this.universe =
            runtime.getService<AckiosUniverseRuntime>(
                "universeRuntime"
            );

    }

    public async initialize(): Promise<void> {}

    public start(): void {}

    public stop(): void {}

    public async loadProject(
        root: string
    ): Promise<void> {

        this.currentProject = root;

        this.currentUniverse =
            await this.universe.createProjectUniverse(
                root
            );

    }

    public getUniverse() {

        return this.currentUniverse;

    }
    public async refreshProject() {

        if(!this.currentProject){

            return null;

        }

        this.currentUniverse =
            await this.universe.createProjectUniverse(
                this.currentProject
            );

        return this.currentUniverse;

    }

    public update() {

        if(!this.currentUniverse){

            return null;

        }

        const result =
            this.universe.update(
                this.currentUniverse
            );

        if(result?.universe){

            this.currentUniverse =
                result.universe;

        }

        return result;

    }

    public getState() {

        const universe =
            this.currentUniverse;

        return {

            active:
                universe !== null,

            project:
                this.currentProject,

            objects:
                universe?.objects.length ?? 0,

            timestamp:
                new Date()

        };

    }

}
