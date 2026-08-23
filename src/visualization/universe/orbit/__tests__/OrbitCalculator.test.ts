import { describe, expect, test } from "vitest";

import { OrbitCalculator } from "../OrbitCalculator.js";


describe(
    "OrbitCalculator",
    () => {


        test(
            "calculates orbital position",
            () => {

                const calculator =
                    new OrbitCalculator();

                const position =
                    calculator.calculate(
                        10,
                        0
                    );

                expect(
                    position.x
                ).toBe(10);

                expect(
                    position.y
                ).toBe(0);

                expect(
                    position.z
                ).toBe(0);

            }
        );


        test(
            "keeps zero inclination in XY plane",
            () => {

                const calculator =
                    new OrbitCalculator();

                const position =
                    calculator.calculate(
                        10,
                        Math.PI / 2,
                        {
                            inclination: 0,
                            ascendingNode: 0,
                            eccentricity: 0
                        }
                    );

                expect(
                    position.x
                ).toBeCloseTo(
                    0,
                    8
                );

                expect(
                    position.y
                ).toBeCloseTo(
                    10,
                    8
                );

                expect(
                    position.z
                ).toBeCloseTo(
                    0,
                    8
                );

            }
        );


        test(
            "inclination produces Z displacement",
            () => {

                const calculator =
                    new OrbitCalculator();

                const position =
                    calculator.calculate(
                        10,
                        Math.PI / 2,
                        {
                            inclination:
                                Math.PI / 2,

                            ascendingNode:
                                0,

                            eccentricity:
                                0
                        }
                    );

                expect(
                    position.x
                ).toBeCloseTo(
                    0,
                    8
                );

                expect(
                    position.y
                ).toBeCloseTo(
                    0,
                    8
                );

                expect(
                    Math.abs(
                        position.z
                    )
                ).toBeGreaterThan(
                    9.9
                );

            }
        );


        test(
            "ascending node rotates orbital plane",
            () => {

                const calculator =
                    new OrbitCalculator();

                const position =
                    calculator.calculate(
                        10,
                        0,
                        {
                            inclination:
                                Math.PI / 2,

                            ascendingNode:
                                Math.PI / 2,

                            eccentricity:
                                0
                        }
                    );

                expect(
                    Math.abs(
                        position.y
                    )
                ).toBeGreaterThan(
                    9.9
                );

            }
        );


        test(
            "eccentricity creates elliptical radius",
            () => {

                const calculator =
                    new OrbitCalculator();

                const position =
                    calculator.calculate(
                        10,
                        0,
                        {
                            inclination:
                                0,

                            ascendingNode:
                                0,

                            eccentricity:
                                0.5
                        }
                    );

                expect(
                    position.x
                ).toBeCloseTo(
                    5,
                    8
                );

            }
        );


    }
);
