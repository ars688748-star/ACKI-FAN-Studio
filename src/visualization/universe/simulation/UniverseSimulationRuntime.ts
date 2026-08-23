import type { Universe } from "../model/Universe.js";

import type { UniverseEvent } from "../events/UniverseEvent.js";

import { UniverseEventDispatcher } from "../events/UniverseEventDispatcher.js";

import { UniverseOrbitRuntime } from "../orbit/UniverseOrbitRuntime.js";

import { UniverseRenderer } from "../renderer/UniverseRenderer.js";

import { UniverseRuntime } from "../runtime/UniverseRuntime.js";

import { UniverseReactionRuntime } from "../reaction/UniverseReactionRuntime.js";

import { UniverseActionRuntime } from "../action/UniverseActionRuntime.js";


export interface UniverseSimulationUpdateResult {

    readonly universe:
        Universe;

    readonly renderedObjects:
        ReturnType<UniverseRenderer["render"]>;

}


export class UniverseSimulationRuntime {


    private readonly eventDispatcher =
        new UniverseEventDispatcher();


    private readonly orbitRuntime =
        new UniverseOrbitRuntime();


    public constructor(

        private readonly runtime:
            UniverseRuntime,

        private readonly renderer:
            UniverseRenderer,

        private readonly reactionRuntime:
            UniverseReactionRuntime =
                new UniverseReactionRuntime(),

        private readonly actionRuntime:
            UniverseActionRuntime =
                new UniverseActionRuntime()

    ) {}


    public update(

        universe: Universe,

        delta: number

    ): UniverseSimulationUpdateResult {

        const positions =
            new Map<
                string,
                {
                    x: number;
                    y: number;
                    z: number;
                }
            >();


        const objects =
            universe.objects.map(

                object => {

                    const parentPosition =
                        object.parentId
                            ? (
                                positions.get(
                                    object.parentId
                                ) ?? {
                                    x: 0,
                                    y: 0,
                                    z: 0
                                }
                            )
                            : {
                                x: 0,
                                y: 0,
                                z: 0
                            };


                    const position =
                        this.orbitRuntime.update(

                            object,

                            delta,

                            parentPosition

                        );


                    const normalizedPosition = {

                        x:
                            Number(position?.x) || 0,

                        y:
                            Number(position?.y) || 0,

                        z:
                            Number(position?.z) || 0

                    };


                    positions.set(

                        object.id,

                        normalizedPosition

                    );


                    return {

                        ...object,

                        position:
                            normalizedPosition

                    };

                }

            );


        const updatedUniverse: Universe = {

            ...universe,

            objects

        };


        const renderedObjects =
            this.renderer.render(

                updatedUniverse

            );


        return {

            universe:
                updatedUniverse,

            renderedObjects

        };

    }


    public processEvent(

        event:
            Parameters<
                UniverseRuntime["process"]
            >[0],

        universe:
            Universe

    ): Universe {


        const reaction =
            this.reactionRuntime.process(

                event.type

            );


        if(reaction.reaction){

            const action = {

                type:
                    "object-state" as const,

                targetId:
                    event.targetId,

                payload: {

                    state:
                        reaction.reaction

                }

            };


            this.actionRuntime.run(

                action

            );

        }


        const updatedUniverse =
            this.eventDispatcher.dispatch(

                event,

                universe

            );


        this.runtime.process(

            event

        );


        return updatedUniverse;

    }


}
