import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import type { ProjectStructure } from "./architecture/index.js";
import type { IStructureScanner } from "./IStructureScanner.js";

export class StructureScanner
implements IStructureScanner {

    private readonly ignoredDirectories =
        new Set([
            "node_modules",
            ".git",
            ".work",
            "dist",
            "out",
            "release-package"
        ]);

    scan(
        root: string
    ): ProjectStructure {

        const directories: string[] = [];
        const files: string[] = [];

        this.walk(
            root,
            root,
            directories,
            files
        );

        return {
            directories,
            files
        };

    }

    private walk(
        root: string,
        current: string,
        directories: string[],
        files: string[]
    ): void {

        for (const entry of readdirSync(current)) {

            const full =
                join(
                    current,
                    entry
                );

            const relativePath =
                relative(
                    root,
                    full
                ).replace(
                    /\\/g,
                    "/"
                );

            const stat =
                statSync(full);

            if (stat.isDirectory()) {

                if (
                    this.ignoredDirectories.has(
                        entry
                    )
                ) {

                    continue;

                }

                directories.push(
                    relativePath
                );

                this.walk(
                    root,
                    full,
                    directories,
                    files
                );

            }
            else {

                files.push(
                    relativePath
                );

            }

        }

    }

}
