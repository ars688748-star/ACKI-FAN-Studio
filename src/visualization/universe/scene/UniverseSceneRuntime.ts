import type { Universe } from "../model/Universe.js";

import type { UniverseEvent } from "../events/UniverseEvent.js";

import type { UniverseSceneState } from "./UniverseSceneState.js";

import { UniverseController } from "../controller/UniverseController.js";

import { CameraAutoFocusRuntime } from "../camera/focus/CameraAutoFocusRuntime.js";

import { CameraFocusExecutor } from "../camera/focus/CameraFocusExecutor.js";

import { UniverseCameraController } from "../camera/UniverseCameraController.js";


export class UniverseSceneRuntime {


    private readonly cameraController =

        new UniverseCameraController();


    private readonly focusRuntime =

        new CameraAutoFocusRuntime(

            new CameraFocusExecutor(

                this.cameraController

            )

        );


    public constructor(

        private readonly controller:

            UniverseController

    ) {}


    public update(

        universe: Universe

    ): UniverseSceneState {


        const result =

            this.controller.update(

                universe

            );


        return {

            universe:

                result.universe,

            renderedObjects:

                result.renderedObjects,

            updatedAt:

                new Date()

        };

    }


    public getUniverse(): Universe | undefined {

        return this.controller.getCurrentUniverse();

    }


    public processEvent(

        event: UniverseEvent

    ): Universe {

        const updatedUniverse =

            this.controller.dispatchEvent(

                event

            );


        this.focusRuntime.process(

            event

        );


        return updatedUniverse;

    }

}