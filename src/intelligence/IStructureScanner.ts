import type { ProjectStructure } from "./architecture/ProjectStructure.js";

export interface IStructureScanner {

    scan(
        root: string
    ): ProjectStructure;

}
