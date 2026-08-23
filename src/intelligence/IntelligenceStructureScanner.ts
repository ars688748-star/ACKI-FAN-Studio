import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import type { ProjectStructure } from "./architecture/ProjectStructure.js";
import type { IStructureScanner } from "./IStructureScanner.js";

export class IntelligenceStructureScanner
implements IStructureScanner {

    private readonly architectureDirectories = [
        "src/components",
        "src/pages",
        "src/app",
        "src/services",
        "src/use-cases",
        "src/application",
        "src/domain",
        "src/entities",
        "src/models",
        "src/infrastructure",
        "src/repositories",
        "src/database",
        "tests",
        "__tests__",
        "src/features",
        "src/shared",
        "packages"
    ];

    private readonly configurationFiles = [
        "eslint.config.js",
        ".eslintrc",
        ".eslintrc.json",
        ".eslintrc.js",
        ".prettierrc",
        ".prettierrc.json",
        ".prettierrc.js",
        "turbo.json",
        "pnpm-workspace.yaml"
    ];

    scan(
        root: string
    ): ProjectStructure {

        const directories: string[] = [];
        const files: string[] = [];

        for (
            const directory
            of this.architectureDirectories
        ) {

            if (
                existsSync(
                    join(
                        root,
                        directory
                    )
                )
            ) {

                directories.push(
                    directory
                );

            }

        }

        for (
            const file
            of this.configurationFiles
        ) {

            if (
                existsSync(
                    join(
                        root,
                        file
                    )
                )
            ) {

                files.push(
                    file
                );

            }

        }

        if (
            existsSync(
                join(
                    root,
                    "src"
                )
            ) &&
            this.containsTypeScript(
                join(
                    root,
                    "src"
                )
            )
        ) {

            files.push(
                "src/__ackios_typescript_detected__.ts"
            );

        }

        return {
            directories,
            files
        };

    }

    private containsTypeScript(
        directory: string
    ): boolean {

        let entries: string[];

        try {

            entries =
                readdirSync(
                    directory
                );

        }
        catch {

            return false;

        }

        for (
            const entry
            of entries
        ) {

            const path =
                join(
                    directory,
                    entry
                );

            let stats;

            try {

                stats =
                    statSync(path);

            }
            catch {

                continue;

            }

            if (
                stats.isDirectory()
            ) {

                if (
                    entry === "node_modules" ||
                    entry === "dist" ||
                    entry === ".git"
                ) {

                    continue;

                }

                if (
                    this.containsTypeScript(
                        path
                    )
                ) {

                    return true;

                }

                continue;

            }

            if (
                entry.endsWith(".ts")
            ) {

                return true;

            }

        }

        return false;

    }

}
