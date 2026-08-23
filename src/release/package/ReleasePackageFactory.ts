import { ReleasePackageService } from "./ReleasePackageService.js";
import { ReleasePackageBuilder } from "./ReleasePackageBuilder.js";
import { ChecksumGenerator } from "./ChecksumGenerator.js";
import { PackagingFactory } from "../packaging/PackagingFactory.js";

export class ReleasePackageFactory {

    public static create() {

        const builder =
            new ReleasePackageBuilder();

        const checksum =
            new ChecksumGenerator();

        const packaging =
            PackagingFactory.create();

        return new ReleasePackageService(
            builder,
            checksum,
            packaging
        );
    }
}
