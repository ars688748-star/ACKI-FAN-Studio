import type { ArchitectureViolation } from "../../architecture/model/ArchitectureViolation.js";
import type { ArchitectureFixSuggestion } from "./ArchitectureFixSuggestion.js";


export interface ArchitectureFixProvider {


    supports(
        violation:
            ArchitectureViolation
    ):
        boolean;



    create(
        violations:
            readonly ArchitectureViolation[]
    ):
        ArchitectureFixSuggestion;


}
