import { ObjectRegistry } from "./ObjectRegistry.js";

import { ObjectRemover } from "./ObjectRemover.js";

import type { Universe } from "../model/Universe.js";

import type { CelestialObject } from "../model/CelestialObject.js";

export class ObjectLifecycleManager {

    private readonly remover =
        new ObjectRemover();


    public constructor(

        private readonly registry:
            ObjectRegistry

    ) {}


    public register(

        universe: Universe,

        object: CelestialObject

    ): Universe {

        this.registry.add(

            object.id,

            object

        );


        return {

            ...universe,

            objects: [

                ...universe.objects,

                object

            ]

        };

    }


    public remove(

        universe: Universe,

        objectId: string

    ): Universe {

        this.remover.remove(

            this.registry,
            objectId

        );


        return {

            ...universe,

            objects:

                universe.objects.filter(

                    object =>
                        object.id !== objectId

                )

        };

    }

}
