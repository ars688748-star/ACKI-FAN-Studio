export interface OrbitPosition {

    readonly x:
        number;

    readonly y:
        number;

    readonly z:
        number;

}


export interface OrbitGeometry {

    readonly inclination?:
        number;

    readonly ascendingNode?:
        number;

    readonly eccentricity?:
        number;

}


export class OrbitCalculator {


    public calculate(

        radius: number,

        angle: number,

        geometry: OrbitGeometry = {}

    ): OrbitPosition {


        const inclination =
            Number.isFinite(
                geometry.inclination
            )
                ? geometry.inclination!
                : 0;


        const ascendingNode =
            Number.isFinite(
                geometry.ascendingNode
            )
                ? geometry.ascendingNode!
                : 0;


        const eccentricity =
            Number.isFinite(
                geometry.eccentricity
            )
                ? Math.max(
                    0,
                    Math.min(
                        0.999999,
                        geometry.eccentricity!
                    )
                )
                : 0;


        const safeRadius =
            Math.max(
                0,
                Number(radius) || 0
            );


        const denominator =
            1 +
            eccentricity *
            Math.cos(angle);


        const orbitalRadius =
            denominator === 0
                ? safeRadius
                : (
                    safeRadius *
                    (
                        1 -
                        eccentricity *
                        eccentricity
                    )
                ) /
                denominator;


        const localX =
            orbitalRadius *
            Math.cos(angle);


        const localY =
            orbitalRadius *
            Math.sin(angle);


        const cosNode =
            Math.cos(
                ascendingNode
            );


        const sinNode =
            Math.sin(
                ascendingNode
            );


        const cosInclination =
            Math.cos(
                inclination
            );


        const sinInclination =
            Math.sin(
                inclination
            );


        return {

            x:
                localX *
                cosNode -
                localY *
                sinNode *
                cosInclination,


            y:
                localX *
                sinNode +
                localY *
                cosNode *
                cosInclination,


            z:
                localY *
                sinInclination

        };

    }

}
