import { ArchitectureInspectionResult } from "./ArchitectureInspectionResult.js";
import { RepositoryBoundaryResult } from "../../architecture/boundary/RepositoryBoundaryResult.js";
import type { SourceFile } from "../../architecture/source/SourceFile.js";

export interface InspectionContext{

    result:ArchitectureInspectionResult;

    files:string[];

    sources?:readonly SourceFile[];

    repositoryBoundary?:RepositoryBoundaryResult;

}

