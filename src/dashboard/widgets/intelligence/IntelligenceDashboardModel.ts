export interface IntelligenceDashboardModel {

    workspace: {

        name: string;

        version: string;

        root: string;

    };


    score: {

        overall: number;

        architecture: number;

        risks: number;

    };


    architecture: {

        type: string;

        layers: number;

        tests: boolean;

        lint: boolean;

        formatter: boolean;

    };


    dependencies: {

        total: number;

    };


    technologies: {

        name: string;

        category: string;

    }[];


    risks: {

        score: number;

        count: number;

    };


    recommendations: {

        count: number;

    };

}
