import { ipcMain } from "electron";
import type { GalaxyNode } from "../../../../src/visualization/galaxy/model/GalaxyNode.js";
import { GalaxyHost } from "../GalaxyHost.js";

export class GalaxyIPC {

    private registered = false;

    public constructor(
        private readonly galaxy: GalaxyHost
    ) {}

    public register(): void {

        if (this.registered) {

            return;

        }

        this.registered = true;

        ipcMain.handle(
            "galaxy:get-state",
            async () => {

                return this.galaxy.getState();

            }
        );

        ipcMain.handle(
            "galaxy:get-frame",
            async () => {

                return this.galaxy.getFrame();

            }
        );

        ipcMain.handle(
            "galaxy:load-architecture",
            async (
                _event,
                root: string
            ) => {

                await this.galaxy.loadArchitecture(root);

                return this.galaxy.getState();

            }
        );
        ipcMain.handle(
            "galaxy:resize",
            async (
                _event,
                width: number,
                height: number
            ) => {

                return this.galaxy.resize(
                    width,
                    height
                );

            }
        );

        ipcMain.handle(
            "galaxy:select-node",
            async (
                _event,
                node: GalaxyNode
            ) => {

                this.galaxy.selectNode(
                    node
                );

                return this.galaxy.getState();

            }
        );

        ipcMain.handle(
            "galaxy:start",
            async () => {

                this.galaxy.start();

                return this.galaxy.getState();

            }
        );

        ipcMain.handle(
            "galaxy:stop",
            async () => {

                this.galaxy.stop();

                return this.galaxy.getState();

            }
        );

    }

}
