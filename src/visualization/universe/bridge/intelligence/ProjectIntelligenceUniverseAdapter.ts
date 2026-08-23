import type {
    ProjectIntelligenceReport
} from "../../../../intelligence/ProjectIntelligenceReport.js";

import type {
    UniverseIntelligenceSource
} from "./UniverseIntelligenceBridge.js";

export class ProjectIntelligenceUniverseAdapter {

    public collect(
        report: ProjectIntelligenceReport
    ): UniverseIntelligenceSource[] {

        const sources: UniverseIntelligenceSource[] = [];
sources.push(
            ...this.createArchitectureLayers(
                report
            )
        );

        sources.push(
            ...this.createTechnologies(
                report
            )
        );

        sources.push(
            ...this.createDependencies(
                report
            )
        );

        return sources;

    }

    private createArchitectureLayers(
        report: ProjectIntelligenceReport
    ): UniverseIntelligenceSource[] {

        return report.architecture.layers.map(
            (layer, index) => {

                return {

                    id:
                        `architecture-layer-${index}`,

                    name:
                        layer,

                    type:
                        "planet",

                    role:
                        "subsystem",

                    parentId:
                        "ackios-core",

                    score:
                        report.architecture.score,

                    orbitRadius:
                        120 + index * 35,

                    orbitAngle:
                        this.angle(
                            index,
                            report.architecture.layers.length
                        )

                };

            }
        );

    }


    private createTechnologies(
        report: ProjectIntelligenceReport
    ): UniverseIntelligenceSource[] {

        return report.technologies.map(
            (technology, index) => {

                return {

                    id:
                        `technology-${this.slug(
                            technology.name
                        )}`,

                    name:
                        technology.name,

                    type:
                        "planet",

                    role:
                        "module",

                    parentId:
                        "ackios-core",

                    score:
                        100,

                    orbitRadius:
                        260,

                    orbitAngle:
                        this.angle(
                            index,
                            report.technologies.length
                        )

                };

            }
        );

    }


    private createDependencies(
        report: ProjectIntelligenceReport
    ): UniverseIntelligenceSource[] {

        return report.dependencies.dependencies.map(
            (dependency, index) => {

                return {

                    id:
                        `dependency-${this.slug(
                            dependency.name
                        )}`,

                    name:
                        `${dependency.name}@${dependency.version}`,

                    type:
                        "satellite",

                    role:
                        "infrastructure",

                    parentId:
                        "ackios-core",

                    score:
                        100,

                    orbitRadius:
                        330,

                    orbitAngle:
                        this.angle(
                            index,
                            report.dependencies.dependencies.length
                        )

                };

            }
        );

    }


    private angle(
        index: number,
        total: number
    ): number {

        if (total <= 0) {

            return 0;

        }

        return (
            (Math.PI * 2) /
            total
        ) * index;

    }


    private slug(
        value: string
    ): string {

        return value
            .toLowerCase()
            .replace(
                /[^a-z0-9]+/g,
                "-"
            )
            .replace(
                /^-+|-+$/g,
                ""
            );

    }

}
