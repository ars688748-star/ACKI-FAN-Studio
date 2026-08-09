import type { ReleaseHealthWidgetModel } from "./ReleaseHealthWidgetModel.js";


export interface ReleaseGateResult {

status:
"READY" | "BLOCKED";


reasons:
string[];


warnings:
string[];

}



export function evaluateReleaseGate(
model:
ReleaseHealthWidgetModel
):
ReleaseGateResult {


const reasons:string[] = [];

const warnings:string[] = [];



if(model.runtime !== "READY") {

reasons.push(
"Runtime is not ready."
);

}



if(model.brain !== "ONLINE") {

reasons.push(
"Brain system is offline."
);

}



if(model.dashboard !== "READY") {

reasons.push(
"Dashboard is not ready."
);

}



if(model.build !== "PASS") {

reasons.push(
"Build failed."
);

}



if(model.tests !== "PASS") {

reasons.push(
"Tests failed."
);

}



if(model.architecture === "WARNING") {

warnings.push(
`${model.fixes} architecture issues detected.`
);

}



return {


status:
reasons.length === 0
? "READY"
: "BLOCKED",


reasons,


warnings


};


}
