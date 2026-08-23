import type { CelestialObject } from "../model/CelestialObject.js";

export class UniverseSpatialLayout {

    public apply(
        objects: CelestialObject[]
    ): CelestialObject[] {

        const byId =
            new Map(
                objects.map(
                    object => [
                        object.id,
                        object
                    ]
                )
            );

        const resolved =
            new Map<
                string,
                {
                    x: number;
                    y: number;
                    z: number;
                }
            >();

        const resolving =
            new Set<string>();

        for(const object of objects){

            this.resolve(
                object,
                byId,
                resolved,
                resolving
            );

        }

        return objects.map(
            object => {

                const position =
                    resolved.get(
                        object.id
                    );

                if(!position){

                    return object;

                }

                return {

                    ...object,

                    position

                };

            }
        );

    }


    private resolve(
        object: CelestialObject,
        byId: Map<string, CelestialObject>,
        resolved: Map<
            string,
            {
                x: number;
                y: number;
                z: number;
            }
        >,
        resolving: Set<string>
    ) {

        const existing =
            resolved.get(
                object.id
            );

        if(existing){

            return existing;

        }

        if(resolving.has(object.id)){

            return {
                x: 0,
                y: 0,
                z: 0
            };

        }

        resolving.add(
            object.id
        );

        if(object.type === "star"){

            const position = {
                x: 0,
                y: 0,
                z: 0
            };

            resolved.set(
                object.id,
                position
            );

            resolving.delete(
                object.id
            );

            return position;

        }

        let parentPosition = {
            x: 0,
            y: 0,
            z: 0
        };

        if(object.parentId){

            const parent =
                byId.get(
                    object.parentId
                );

            if(parent){

                parentPosition =
                    this.resolve(
                        parent,
                        byId,
                        resolved,
                        resolving
                    );

            }

        }

        const orbit =
            object.orbit;

        if(!orbit){

            const fallback =
                this.fallbackPosition(
                    object
                );

            const position = {

                x:
                    parentPosition.x +
                    fallback.x,

                y:
                    parentPosition.y +
                    fallback.y,

                z:
                    parentPosition.z +
                    fallback.z

            };

            resolved.set(
                object.id,
                position
            );

            resolving.delete(
                object.id
            );

            return position;

        }

        const position = {

            x:
                parentPosition.x +
                Math.cos(
                    orbit.angle
                ) *
                orbit.radius,

            y:
                parentPosition.y +
                Math.sin(
                    orbit.angle
                ) *
                orbit.radius,

            z:
                parentPosition.z

        };

        resolved.set(
            object.id,
            position
        );

        resolving.delete(
            object.id
        );

        return position;

    }


    private fallbackPosition(
        object: CelestialObject
    ) {

        let hash = 0;

        for(
            let index = 0;
            index < object.id.length;
            index++
        ){

            hash =
                (
                    hash * 31 +
                    object.id.charCodeAt(index)
                ) >>> 0;

        }

        const angle =
            (
                hash % 628
            ) / 100;

        const radius =
            object.type === "planet"
                ? 220
                : object.type === "moon"
                    ? 70
                    : 45;

        return {

            x:
                Math.cos(angle) *
                radius,

            y:
                Math.sin(angle) *
                radius,

            z:
                0

        };

    }

}