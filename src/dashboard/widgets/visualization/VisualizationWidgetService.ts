import type { GalaxyVisualizationRuntime } from "../../../visualization/galaxy/GalaxyVisualizationRuntime.js";
import type { AckiosUniverseRuntime } from "../../../visualization/universe/kernel/AckiosUniverseRuntime.js";
import type { Workspace } from "../../../workspace/Workspace.js";

export class VisualizationWidgetService {

    public constructor(

        private readonly galaxy:
            GalaxyVisualizationRuntime,

        private readonly universe:
            AckiosUniverseRuntime,

        private readonly workspace:
            Workspace

    ) {}

    public async getWidget() {

        const baseUniverse =
            await this.universe.createUniverse();

        let projectUniverse =
            baseUniverse;

        let workspaceLoaded =
            true;

        try {

            const project =
                this.workspace.getState();

            projectUniverse =
                await this.universe.createProjectUniverse(
                    project.project.root
                );

        }
        catch {

            workspaceLoaded =
                false;

        }

        return {

            galaxy: {

                rendering:
                    this.galaxy.isRendering(),

                viewport:
                    this.galaxy.getViewport(),

                frame:
                    this.galaxy.getCurrentFrame()

            },

            universe: {

                status:
                    "active",

                workspaceLoaded,

                id:
                    projectUniverse.id,

                name:
                    projectUniverse.name,

                objects:
                    projectUniverse.objects,

                objectCount:
                    projectUniverse.objects.length,

                stars:
                    projectUniverse.objects.filter(
                        object =>
                            object.type === "star"
                    ).length,

                planets:
                    projectUniverse.objects.filter(
                        object =>
                            object.type === "planet"
                    ).length,

                moons:
                    projectUniverse.objects.filter(
                        object =>
                            object.type === "moon"
                    ).length,

                satellites:
                    projectUniverse.objects.filter(
                        object =>
                            object.type === "satellite"
                    ).length,

                comets:
                    projectUniverse.objects.filter(
                        object =>
                            object.type === "comet"
                    ).length

            }

        };

    }

}