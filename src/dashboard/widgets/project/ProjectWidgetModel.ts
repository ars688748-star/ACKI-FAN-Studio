import type { ArchitectureFixSuggestion } from "../../../intelligence/fix/ArchitectureFixSuggestion.js";

export interface ProjectWidgetModel {

title:
    string;

project: {

    name:
        string;

    version:
        string;

    root:
        string;

};

environment: {

    platform:
        string;

    nodeVersion:
        string;

};

git: {

    branch:
        string;

    commit:
        string;

};

framework: {

    typescript:
        boolean;

    electron:
        boolean;

    react:
        boolean;

};



architecture: {

files:
    number;

modules:
    number;

nodes:
    number;

edges:
    number;

};

architectureFixes:
ArchitectureFixSuggestion[];

complexity: {


architectureHealth: {

violations:
number;

status:
string;

details:
Array<{

rule:
string;

message:
string;

source:
string;

target?:
string;

}>;

};
dependencies:
number;

coupling:
number;

};
dependencies: {

    production:
        number;

    development:
        number;

};


health: {

    build:
        string;

    tests:
        string;

};


recommendations:

    string[];

}












