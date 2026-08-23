import { ipcMain } from "electron";
import { UniverseHost } from "../UniverseHost.js";

export class UniverseIPC {

    private registered = false;

    public constructor(
        private readonly universe: UniverseHost
    ) {}

    public register(): void {

        if (this.registered) {

            return;

        }

        this.registered = true;

        ipcMain.handle(
            "universe:get-state",
            async () => {

                return this.universe.getState();

            }
        );

        ipcMain.handle(
            "universe:get-universe",
            async () => {

                return this.universe.getUniverse();

            }
        );

        ipcMain.handle(
            "universe:load-project",
            async (
                _event,
                root: string
            ) => {

                await this.universe.loadProject(root);

                return this.universe.getState();

            }
        );

        ipcMain.handle(
            "universe:update",
            async () => {

                return this.universe.update();

            }
        );
        ipcMain.handle(
            "universe:refresh-project",
            async () => {

                return await this.universe.refreshProject();

            }
        );

        ipcMain.handle(
            "universe:start",
            async () => {

                this.universe.start();

                return this.universe.getState();

            }
        );

        ipcMain.handle(
            "universe:stop",
            async () => {

                this.universe.stop();

                return this.universe.getState();

            }
        );

    }

}