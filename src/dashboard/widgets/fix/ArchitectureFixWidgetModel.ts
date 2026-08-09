import type { ArchitectureFixSuggestion } from "../../../intelligence/fix/ArchitectureFixSuggestion.js";

export interface ArchitectureFixWidgetModel {

title:
string;

status:
"OK" | "WARNING";

total:
number;

fixes:
ArchitectureFixSuggestion[];

}

