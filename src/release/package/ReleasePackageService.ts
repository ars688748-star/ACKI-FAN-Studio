import { ReleasePackageBuilder } from "./ReleasePackageBuilder.js";
import { ChecksumGenerator } from "./ChecksumGenerator.js";
import { PackagingService } from "../packaging/PackagingService.js";
import type { PackageTarget } from "../packaging/PackageTarget.js";

export class ReleasePackageService {

    public constructor(
        private readonly builder: ReleasePackageBuilder,
        private readonly checksum: ChecksumGenerator,
        private readonly packaging: PackagingService
    ) {}

    public prepare() {

        const packageData =
            this.builder.build();

        const files =
            packageData.manifest.assets.map(
                asset => asset.name
            );

        const packaged =
            (["windows", "linux", "macos"] as PackageTarget[]).map(
                target => this.packaging.create(target)
            );

        return {

            package:
                packageData,

            checksums:
                this.checksum.generate(
                    files
                ),

            packaged

        };
    }
}
