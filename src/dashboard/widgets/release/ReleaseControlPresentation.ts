import type { ReleaseHealthWidgetModel } from "./ReleaseHealthWidgetModel.js";

import {
createReleaseHealthReport
} from "./ReleaseHealthReport.js";


export interface ReleaseControlPresentation {


title:
string;


status:
"READY" | "BLOCKED";


summary:
string;


checks:
{

runtime:
string;

brain:
string;

dashboard:
string;

architecture:
string;

build:
string;

tests:
string;

};


warnings:
string[];


problems:
string[];


actions:
string[];

}



export function createReleaseControlPresentation(
model:
ReleaseHealthWidgetModel
):
ReleaseControlPresentation {


const report =
createReleaseHealthReport(model);



return {


title:
"ACKIOS Release Control",


status:
report.release.status === "READY"
? "READY"
: "BLOCKED",


summary:
report.summary,


checks:
{

runtime:
model.runtime,

brain:
model.brain,

dashboard:
model.dashboard,

architecture:
model.architecture,

build:
model.build,

tests:
model.tests

},


warnings:
[
...report.release.warnings
],


problems:
[
...report.problems,
...report.release.reasons
],


actions:
[
...report.actions
]


};


}
