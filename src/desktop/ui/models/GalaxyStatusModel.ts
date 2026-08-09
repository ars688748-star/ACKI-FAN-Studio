export interface GalaxyStatusModel {

    rendering: boolean;

    nodes: number;

    edges: number;

    frame: number;

    timestamp: number;

    camera: {

        zoom: number;

        position: {

            x: number;

            y: number;

            z: number;

        };

    };

}
