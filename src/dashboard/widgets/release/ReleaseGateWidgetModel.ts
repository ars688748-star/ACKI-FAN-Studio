export interface ReleaseGateWidgetModel {

title:
string;


status:
"READY" | "BLOCKED";


reasons:
string[];


warnings:
string[];

}
