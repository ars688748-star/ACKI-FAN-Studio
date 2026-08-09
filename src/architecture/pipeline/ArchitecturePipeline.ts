import type { ArchitectureContext } from "../model/ArchitectureContext.js";
import type { PipelineStage } from "./PipelineStage.js";

import { ContextStage } from "./stages/ContextStage.js";
import { ScannerStage } from "./stages/ScannerStage.js";
import { SourceLoaderStage } from "./stages/SourceLoaderStage.js";
import { ParserStage } from "./stages/ParserStage.js";
import { GraphStage } from "./stages/GraphStage.js";
import { DependencyStage } from "./stages/DependencyStage.js";
import { MetricsStage } from "./stages/MetricsStage.js";
import { RuleStage } from "./stages/RuleStage.js";
import { ReportStage } from "./stages/ReportStage.js";

import { ArchitectureContextCache } from "../cache/ArchitectureContextCache.js";


export class ArchitecturePipeline {


private readonly cache =
    new ArchitectureContextCache();



private readonly stages: PipelineStage[] = [

    new ContextStage(),

    new ScannerStage(),

    new SourceLoaderStage(),

    new ParserStage(),

    new GraphStage(),

    new DependencyStage(),

    new MetricsStage(),

    new RuleStage(),

    new ReportStage()

];



public async run(
    context: ArchitectureContext
):
    Promise<ArchitectureContext> {


    if (context.root) {

        const cached =
            this.cache.get(
                context.root
            );


        if (cached) {

            return cached;

        }

    }



    context.completedStages = [];


    let current =
        context;



    for (const stage of this.stages) {


        current =
            await stage.execute(
                current
            );


        current.completedStages = [

            ...(current.completedStages ?? []),

            stage.name

        ];

    }



    if (context.root) {

        this.cache.set(
            context.root,
            current
        );

    }



    return current;


}

}

