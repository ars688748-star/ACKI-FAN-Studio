import { resolve } from "node:path";
import type { PackageArtifact } from "./PackageArtifact.js";
import type { IPackager } from "./IPackager.js";

export class WindowsPackager implements IPackager {

    public readonly target = "windows";

    public package(): PackageArtifact {

        return {
            target: "windows",
            name: "ACKIOS-Windows",
            outputPath: resolve("desktop/app/out"),
            createdAt: new Date()
        };

    }

}
