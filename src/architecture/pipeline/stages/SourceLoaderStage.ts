import type { ArchitectureContext } from "../../model/ArchitectureContext.js";
import type { PipelineStage } from "../PipelineStage.js";

import { SourceLoader } from "../../source/SourceLoader.js";

export class SourceLoaderStage implements PipelineStage {

public readonly name = "SourceLoader";

private readonly loader =
    new SourceLoader();


private readonly batchSize =
    32;


public async execute(
    context: ArchitectureContext
): Promise<ArchitectureContext> {

    if (!context.availableFiles?.length) {

        return context;

    }


    const sources = [];


    for (
        let i = 0;
        i < context.availableFiles.length;
        i += this.batchSize
    ) {


        const batch =
            context.availableFiles.slice(
                i,
                i + this.batchSize
            );


        const result =
            await Promise.all(
                batch.map(path =>
                    this.loader.load(path)
                )
            );


        sources.push(
            ...result
        );


    }


    context.sources =
        sources;


    return context;

}

}
