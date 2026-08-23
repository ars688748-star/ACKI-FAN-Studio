import type { Universe } from "../model/Universe.js";

import type { UniverseEvent } from "../events/UniverseEvent.js";

import { UniverseLiveRuntime } from "../tick/UniverseLiveRuntime.js";



export class UniverseController {



    private currentUniverse?: Universe;



    public constructor(

        private readonly liveRuntime:

            UniverseLiveRuntime

    ) {}



    public update(

        universe: Universe

    ) {

        this.currentUniverse =
            universe;


        const result =

            this.liveRuntime.update(

                this.currentUniverse

            );


        this.currentUniverse =

            result.universe;


        return result;

    }



    public getCurrentUniverse(): Universe | undefined {

        return this.currentUniverse;

    }


    public dispatchEvent(

        event: UniverseEvent

    ): Universe {

        if(!this.currentUniverse){

            throw new Error(

                "UniverseController has no current Universe."

            );

        }



        const updatedUniverse =

            this.liveRuntime.processEvent(

                event,

                this.currentUniverse

            );



        this.currentUniverse =

            updatedUniverse;



        return updatedUniverse;

    }



}