import type { ReleaseHealthWidgetModel } from "./ReleaseHealthWidgetModel.js";
import { evaluateReleaseGate } from "./ReleaseGate.js";


export interface ReleaseHealthReport {

title:
string;


status:
string;


summary:
string;


problems:
string[];


actions:
string[];


release:
{

status:
string;

reasons:
string[];

warnings:
string[];

};

}



export function createReleaseHealthReport(
model:
ReleaseHealthWidgetModel
):
ReleaseHealthReport {


const problems:string[] = [];

const actions:string[] = [];

const release =
evaluateReleaseGate(model);



if(model.architecture === "WARNING") {

problems.push(
`${model.fixes} architecture issues detected.`
);

actions.push(
"Review architecture fix suggestions."
);

}


if(model.build === "FAIL") {

problems.push(
"Build failed."
);

actions.push(
"Run build diagnostics."
);

}


if(model.tests === "FAIL") {

problems.push(
"Tests failed."
);

actions.push(
"Run test analysis."
);

}



return {


title:
"Release Health Report",


status:
model.architecture === "OK"
? "READY"
: "WARNING",


summary:
`Runtime: ${model.runtime}, Brain: ${model.brain}, Fixes: ${model.fixes}`,


problems,

actions,

release

};


}









