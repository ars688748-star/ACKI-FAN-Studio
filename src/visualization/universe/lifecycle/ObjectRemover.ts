import { ObjectRegistry } from "./ObjectRegistry.js";

export class ObjectRemover {

    public remove(

        registry: ObjectRegistry,

        id: string

    ): void {

        registry.remove(

            id

        );

    }

}
