export interface WorkspaceStatusModel {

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

}
