import type { ArchitectureViolation } from "../../architecture/model/ArchitectureViolation.js";

import { ArchitectureFixEngine } from "./ArchitectureFixEngine.js";
import { CoreBoundaryFixProvider } from "./providers/CoreBoundaryFixProvider.js";


export class ArchitectureFixService {


private readonly engine =
    new ArchitectureFixEngine([
        new CoreBoundaryFixProvider()
    ]);



public create(
    violations:
        readonly ArchitectureViolation[]
) {

    return this.engine.create(
        violations
    );

}

}
