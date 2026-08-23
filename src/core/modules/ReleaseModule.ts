import { IServiceModule } from "./IServiceModule.js";
import { ServiceContainer } from "../ServiceContainer.js";

import { ReleaseVisibilityService } from "../../release/security/ReleaseVisibilityService.js";
import { ReleaseVisibilityScanner } from "../../release/security/ReleaseVisibilityScanner.js";
import { PrivateFileRule } from "../../release/security/PrivateFileRule.js";

import { ReleasePackageService } from "../../release/package/ReleasePackageService.js";
import { ReleasePackageBuilder } from "../../release/package/ReleasePackageBuilder.js";
import { ChecksumGenerator } from "../../release/package/ChecksumGenerator.js";
import { PackagingFactory } from "../../release/packaging/PackagingFactory.js";

import { ReleaseExecutionService } from "../../release/execution/ReleaseExecutionService.js";
import { GitTagExecution } from "../../release/execution/GitTagExecution.js";
import { GitHubReleaseExecution } from "../../release/execution/GitHubReleaseExecution.js";
import { ReleaseAssetCheck } from "../../release/execution/ReleaseAssetCheck.js";

import { PublicationService } from "../../release/publication/PublicationService.js";
import { GitTagManager } from "../../release/publication/GitTagManager.js";
import { GitHubReleasePublisher } from "../../release/publication/GitHubReleasePublisher.js";
import { ReleaseNotesGenerator } from "../../release/publication/ReleaseNotesGenerator.js";
import { AssetUploader } from "../../release/publication/AssetUploader.js";
import { PublicationWorkflow } from "../../release/publication/PublicationWorkflow.js";

import { ReleasePreparationFactory } from "../../release/preparation/ReleasePreparationFactory.js";
import { ReleaseValidationFactory } from "../../release/validation/ReleaseValidationFactory.js";
import { ReleaseGateFactory } from "../../release/gate/ReleaseGateFactory.js";
import { ReleaseCandidateFactory } from "../../release/candidate/ReleaseCandidateFactory.js";
import { ReleaseFreezeFactory } from "../../release/freeze/ReleaseFreezeFactory.js";
import { ReleaseFinalFactory } from "../../release/finalization/ReleaseFinalFactory.js";
import { ReleaseSealFactory } from "../../release/seal/ReleaseSealFactory.js";
import { PublicReleasePreparationFactory } from "../../release/publication-check/PublicReleasePreparationFactory.js";
import { ReleaseHealthFactory } from "../../release/health/ReleaseHealthFactory.js";
import { ReleaseVerificationFactory } from "../../release/verification/ReleaseVerificationFactory.js";
import { ReleaseChecklistFactory } from "../../release/checklist/ReleaseChecklistFactory.js";
import { ReleasePipelineService } from "../../release/pipeline/ReleasePipelineService.js";

export class ReleaseModule implements IServiceModule {

    public register(
        container: ServiceContainer
    ): void {

        container.register(
            "releaseVisibility",
            new ReleaseVisibilityService(
                new ReleaseVisibilityScanner(
                    new PrivateFileRule()
                )
            )
        );

        container.register(
            "releasePackage",
            new ReleasePackageService(
                new ReleasePackageBuilder(),
                new ChecksumGenerator(),
                PackagingFactory.create()
            )
        );

        container.register(
            "releaseExecution",
            new ReleaseExecutionService(
                new GitTagExecution(),
                new GitHubReleaseExecution(),
                new ReleaseAssetCheck()
            )
        );

        container.register(
            "releasePublication",
            new PublicationService(
                new GitTagManager(),
                new GitHubReleasePublisher(),
                new ReleaseNotesGenerator(),
                new AssetUploader(),
                new PublicationWorkflow()
            )
        );

        container.registerFactory(
            "releasePreparation",
            () => ReleasePreparationFactory.create()
        );

        container.registerFactory(
            "releaseValidation",
            () => ReleaseValidationFactory.create()
        );

        container.registerFactory(
            "releaseGate",
            (container) => ReleaseGateFactory.create(container)
        );

        container.registerFactory(
            "releaseCandidate",
            () => ReleaseCandidateFactory.create()
        );

        container.registerFactory(
            "releaseFreeze",
            () => ReleaseFreezeFactory.create()
        );

        container.registerFactory(
            "releaseFinal",
            () => ReleaseFinalFactory.create()
        );

        container.registerFactory(
            "releaseSeal",
            () => ReleaseSealFactory.create()
        );

        container.registerFactory(
            "publicReleasePreparation",
            () => PublicReleasePreparationFactory.create()
        );

        container.registerFactory(
            "releaseHealth",
            () => ReleaseHealthFactory.create()
        );

        container.registerFactory(
            "releaseVerification",
            () => ReleaseVerificationFactory.create()
        );

        container.registerFactory(
            "releaseChecklist",
            () => ReleaseChecklistFactory.create()
        );
        container.registerFactory(
            "releasePipeline",
            () => new ReleasePipelineService(
                container.resolve("releasePreparation"),
                container.resolve("releaseHealth"),
                container.resolve("releaseValidation"),
                container.resolve("releaseChecklist"),
                container.resolve("releaseGate"),
                container.resolve("releaseCandidate"),
                container.resolve("releaseFreeze"),
                container.resolve("releasePackage"),
                container.resolve("releaseVerification"),
                container.resolve("releaseFinal"),
                container.resolve("releaseSeal"),
                container.resolve("publicReleasePreparation")
            )
        );
    }
}