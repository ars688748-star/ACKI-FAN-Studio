import type { CelestialObject } from "../model/CelestialObject.js";

import { OrbitCalculator } from "./OrbitCalculator.js";

import { OrbitAnimator } from "./OrbitAnimator.js";


export class UniverseOrbitRuntime {

    private readonly calculator =
        new OrbitCalculator();

    private readonly animator =
        new OrbitAnimator();


    public update(
        object: CelestialObject,
        delta: number,
        parentPosition = {
            x: 0,
            y: 0,
            z: 0
        }
    ) {

        if(
            !object.orbit
        ){

            return object.position;

        }

        const angle =
            this.animator.update(
                object.id,
                delta,
                object.orbit.angle
            );

        const orbitalPosition =
            this.calculator.calculate(
                object.orbit.radius,
                angle,
                {
                    inclination:
                        object.orbit.inclination,

                    ascendingNode:
                        object.orbit.ascendingNode,

                    eccentricity:
                        object.orbit.eccentricity
                }
            );

        return {

            x:
                parentPosition.x +
                orbitalPosition.x,

            y:
                parentPosition.y +
                orbitalPosition.y,

            z:
                parentPosition.z +
                orbitalPosition.z

        };

    }


    public reset(
        objectId?: string
    ): void {

        this.animator.reset(
            objectId
        );

    }

}