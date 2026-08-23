import { ReleasePreparationService } from "../preparation/ReleasePreparationService.js";
import { ReleaseHealthService } from "../health/ReleaseHealthService.js";
import { ReleaseValidationService } from "../validation/ReleaseValidationService.js";
import { ReleaseChecklistService } from "../checklist/ReleaseChecklistService.js";
import { ReleaseGateService } from "../gate/ReleaseGateService.js";
import { ReleaseCandidateService } from "../candidate/ReleaseCandidateService.js";
import { ReleaseFreezeService } from "../freeze/ReleaseFreezeService.js";
import { ReleasePackageService } from "../package/ReleasePackageService.js";
import { ReleaseVerificationService } from "../verification/ReleaseVerificationService.js";
import { ReleaseFinalService } from "../finalization/ReleaseFinalService.js";
import { ReleaseSealService } from "../seal/ReleaseSealService.js";
import { PublicReleasePreparationService } from "../publication-check/PublicReleasePreparationService.js";

export interface ReleasePipelineReport {

    version: string;

    dryRun: boolean;

    status: "READY" | "BLOCKED";

    stages: Record<string, unknown>;

    failedStage?: string;

    completedStages: string[];

}


export class ReleasePipelineService {

    public constructor(

        private readonly preparation: ReleasePreparationService,

        private readonly health: ReleaseHealthService,

        private readonly validation: ReleaseValidationService,

        private readonly checklist: ReleaseChecklistService,

        private readonly gate: ReleaseGateService,

        private readonly candidate: ReleaseCandidateService,

        private readonly freeze: ReleaseFreezeService,

        private readonly packageService: ReleasePackageService,

        private readonly verification: ReleaseVerificationService,

        private readonly finalization: ReleaseFinalService,

        private readonly seal: ReleaseSealService,

        private readonly publicationPreparation: PublicReleasePreparationService

    ) {}


    public async dryRun(): Promise<ReleasePipelineReport> {

        const stages: Record<string, unknown> = {};

        const completedStages: string[] = [];


        const record = (

            name: string,

            result: unknown

        ): void => {

            stages[name] = result;

            completedStages.push(name);

        };


        try {

            const preparation =
                this.preparation.prepare();

            record(
                "preparation",
                preparation
            );


            const health =
                this.health.check();

            record(
                "health",
                health
            );

            if (!health.healthy) {

                return this.blocked(
                    stages,
                    completedStages,
                    "health"
                );

            }


            const validation =
                this.validation.validate();

            record(
                "validation",
                validation
            );

            if (validation.ready !== true) {

                return this.blocked(
                    stages,
                    completedStages,
                    "validation"
                );

            }


            const checklist =
                this.checklist.validate();

            record(
                "checklist",
                checklist
            );

            if (!checklist.ready) {

                return this.blocked(
                    stages,
                    completedStages,
                    "checklist"
                );

            }


            const gate = await this.gate.validate();

            record(
                "gate",
                gate
            );

            if (gate.ready !== true) {

                return this.blocked(
                    stages,
                    completedStages,
                    "gate"
                );

            }


            /*
             * DRY-RUN BOUNDARY
             *
             * The following existing services can mutate
             * release state:
             *
             * - ReleaseFreezeService.freeze()
             * - ReleaseSealService.seal()
             *
             * Therefore they are intentionally NOT executed
             * by dryRun().
             */

            record(
                "candidate",
                {
                    simulated: true,
                    service: "ReleaseCandidateService"
                }
            );


            record(
                "freeze",
                {
                    simulated: true,
                    service: "ReleaseFreezeService"
                }
            );


            const packageResult =
                this.packageService.prepare();

            record(
                "package",
                packageResult
            );


            const verification =
                this.verification.verify();

            record(
                "verification",
                verification
            );

            if (!verification.ready) {

                return this.blocked(
                    stages,
                    completedStages,
                    "verification"
                );

            }


            const finalization =
                this.finalization.finalize();

            record(
                "finalization",
                finalization
            );

            if (!finalization.ready) {

                return this.blocked(
                    stages,
                    completedStages,
                    "finalization"
                );

            }


            record(
                "seal",
                {
                    simulated: true,
                    service: "ReleaseSealService"
                }
            );


            const publication =
                this.publicationPreparation.prepare();

            record(
                "publicationPreparation",
                publication
            );

            if (!publication.ready) {

                return this.blocked(
                    stages,
                    completedStages,
                    "publicationPreparation"
                );

            }


            return {

                version: "1.0.0",

                dryRun: true,

                status: "READY",

                stages,

                completedStages

            };

        }
        catch (error) {

            return {

                version: "1.0.0",

                dryRun: true,

                status: "BLOCKED",

                stages: {

                    ...stages,

                    error:
                        error instanceof Error
                            ? error.message
                            : String(error)

                },

                failedStage:
                    completedStages.at(-1),

                completedStages

            };

        }

    }


    private blocked(

        stages: Record<string, unknown>,

        completedStages: string[],

        failedStage: string

    ): ReleasePipelineReport {

        return {

            version: "1.0.0",

            dryRun: true,

            status: "BLOCKED",

            stages,

            failedStage,

            completedStages

        };

    }

}


export class ReleasePipelineBlockedError extends Error {

    public constructor(

        public readonly stage: string,

        public readonly result: unknown

    ) {

        super(
            `Release pipeline blocked at stage: ${stage}`
        );

        this.name = "ReleasePipelineBlockedError";

    }

}
