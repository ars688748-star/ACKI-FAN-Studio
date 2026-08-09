export interface ReleaseHealthWidgetModel {

title:
string;


runtime:
"READY" | "ERROR";


brain:
"ONLINE" | "OFFLINE";


dashboard:
"READY" | "ERROR";


architecture:
"OK" | "WARNING";


fixes:
number;


build:
"PASS" | "FAIL";


tests:
"PASS" | "FAIL";

}
