export interface PluginStatusModel {

    count:
        number;


    plugins:
    {
        id:
            string;

        name:
            string;

        version:
            string;

        status:
            string;

    }[];

}
