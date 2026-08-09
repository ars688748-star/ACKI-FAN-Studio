import type { ArchitectureFixWidgetModel } from "./ArchitectureFixWidgetModel.js";

export interface ArchitectureFixPresentation {

title:
string;

status:
string;

summary:
string;

items:
string[];

}


export function presentArchitectureFix(
model:
ArchitectureFixWidgetModel
):
ArchitectureFixPresentation {


return {

title:
model.title,

status:
model.status,

summary:
`Total fixes: ${model.total}`,

items:
model.fixes.map(
fix =>
[
`Rule: ${fix.rule}`,
`Problem: ${fix.problem}`,
`Impact: ${fix.impact}`,
`Files: ${fix.affectedFiles.join(", ")}`,
`Action: ${fix.suggestedAction}`
].join("\n")
)

};

}
