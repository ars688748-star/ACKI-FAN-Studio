import { ArchitectureInspectionResult } from "../models/ArchitectureInspectionResult.js";

import { RuntimeAnalyzer } from "../analyzers/RuntimeAnalyzer.js";
import { ServiceAnalyzer } from "../analyzers/ServiceAnalyzer.js";
import { DirectNewAnalyzer } from "../analyzers/DirectNewAnalyzer.js";

import { PlatformScanner } from "../../platform/scanner/services/PlatformScanner.js";

import { ArchitectureRuleEngine } from "../rules/ArchitectureRuleEngine.js";
import { ArchitectureProviderPipeline } from "../../architecture/providers/ArchitectureProviderPipeline.js";

import { SourceLoader } from "../../architecture/source/SourceLoader.js";

export class ArchitectureInspector {

    public constructor(

        private readonly runtime: RuntimeAnalyzer,

        private readonly services: ServiceAnalyzer,

        private readonly directNew: DirectNewAnalyzer,

        private readonly scanner: PlatformScanner,

        private readonly rules: ArchitectureRuleEngine,

        private readonly providers: ArchitectureProviderPipeline,

        private readonly sourceLoader: SourceLoader

    ) {}


    public async inspect(): Promise<ArchitectureInspectionResult> {

        const result: ArchitectureInspectionResult = {

            services:0,

            files:0,

            directNews:0,

            imports:0,

            infrastructureNews:0,

            serviceNews:0,

            violationNews:0,

            violationsList:[],

            warnings:[],

            recommendations:[]

        };

    const scan =
            await this.scanner.scan({

                root:"src",

                extensions:[".ts"],

                excludedDirectories:[

                    "node_modules",

                    "dist",

                    ".git"

                ]

            });

    result.files =
            scan.files.length;
    const sources = [];

    for(
        let i = 0;
        i < scan.files.length;
        i += 32
    ){

        const batch =
            scan.files.slice(
                i,
                i + 32
            );

        const loaded =
            await Promise.all(
                batch.map(
                    file =>
                        this.sourceLoader.load(file)
                )
            );

        sources.push(
            ...loaded
        );

    }

    const inspectionContext = {

        result,

        files: scan.files,

        sources

    };

    await this.runtime.analyze(result);

    await this.services.analyze(result);

    await this.directNew.analyze(

            sources,

            result

        );

    await this.providers.execute(
        inspectionContext
    );

    await this.rules.execute(
        inspectionContext
    );


        result.violationNews =
            result.violationsList.length;

    return result;

    }

}