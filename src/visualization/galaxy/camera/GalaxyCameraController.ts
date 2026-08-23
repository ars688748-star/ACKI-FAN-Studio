import type { GalaxyNode } from "../model/GalaxyNode.js";
import type { GalaxyCameraState } from "./GalaxyCameraState.js";


export class GalaxyCameraController {


    private state: GalaxyCameraState = {

        position: {
            x: 0,
            y: 0,
            z: 100
        },

        target: {
            x: 0,
            y: 0,
            z: 0
        },

        zoom: 1,

        rotation: {
            x: 0,
            y: 0,
            z: 0
        }

    };



    public getState(): GalaxyCameraState {

        return this.state;

    }



    public focus(
        node: GalaxyNode
    ): void {


        this.state = {

            ...this.state,

            target: {

                x: node.position.x,

                y: node.position.y,

                z: node.position.z ?? 0

            }

        };

    }



    public setZoom(
        zoom: number
    ): void {


        this.state = {

            ...this.state,

            zoom

        };

    }

    public fitScene(
        nodes: readonly GalaxyNode[],
        viewportWidth: number,
        viewportHeight: number,
        padding: number = 80
    ): void {

        if (!nodes.length) {
            return;
        }

        const validNodes =
            nodes.filter(
                node =>
                    Number.isFinite(node.position.x) &&
                    Number.isFinite(node.position.y)
            );

        if (!validNodes.length) {
            return;
        }

        const xs =
            validNodes.map(
                node => node.position.x
            );

        const ys =
            validNodes.map(
                node => node.position.y
            );

        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);

        const sceneWidth =
            Math.max(
                1,
                maxX - minX
            );

        const sceneHeight =
            Math.max(
                1,
                maxY - minY
            );

        const availableWidth =
            Math.max(
                1,
                viewportWidth - padding * 2
            );

        const availableHeight =
            Math.max(
                1,
                viewportHeight - padding * 2
            );

        const zoom =
            Math.min(
                availableWidth / sceneWidth,
                availableHeight / sceneHeight
            );

        const centerX =
            (minX + maxX) / 2;

        const centerY =
            (minY + maxY) / 2;

        this.state = {

            ...this.state,

            position: {

                ...this.state.position,

                x: centerX,
                y: centerY

            },

            target: {

                ...this.state.target,

                x: centerX,
                y: centerY

            },

            zoom:
                Math.max(
                    0.05,
                    Math.min(
                        2,
                        zoom
                    )
                )

        };

    }



    public reset(): void {


        this.state = {

            position: {
                x: 0,
                y: 0,
                z: 100
            },

            target: {
                x: 0,
                y: 0,
                z: 0
            },

            zoom: 1,

            rotation: {
                x: 0,
                y: 0,
                z: 0
            }

        };

    }


    public applyState(
        state: GalaxyCameraState
    ): void {


        this.state = {

            ...state

        };


    }


}