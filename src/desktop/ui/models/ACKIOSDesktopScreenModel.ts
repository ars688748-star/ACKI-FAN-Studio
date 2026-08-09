export interface ACKIOSDesktopScreenModel {

    application:
        string;


    status:
        string;


    runtime: {

        state:
            string;

    };


    brain: {

        state:
            string;

    };


    health: {

        state:
            string;

    };


    galaxy: {

        rendering:
            boolean | undefined;


        nodes:
            number | undefined;


        edges:
            number | undefined;


        frame:
            number | undefined;

    };


    widgets:
    {

        id:
            string;


        title:
            string;

    }[];

}
