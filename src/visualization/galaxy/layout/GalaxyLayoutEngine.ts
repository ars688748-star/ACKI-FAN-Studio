import type { GalaxyScene } from "../model/GalaxyScene.js";
import type { GalaxyNode } from "../model/GalaxyNode.js";

export class GalaxyLayoutEngine {

    public layout(
        scene: GalaxyScene
    ): GalaxyNode[] {

        const directories =
            scene.nodes.filter(
                node =>
                    node.type === "directory"
            );

        const files =
            scene.nodes.filter(
                node =>
                    node.type === "file"
            );

        const directoryPositions =
            this.layoutDirectories(
                directories
            );

        const directoryNodes =
            directories.map(
                (node, index) => ({
                    ...node,
                    position:
                        directoryPositions[index]
                })
            );

        const directoryMap =
            new Map<string, GalaxyNode>();

        for (const node of directoryNodes) {

            directoryMap.set(
                node.path,
                node
            );

        }

        const fileNodes =
            files.map(
                (node, index) =>
                    this.layoutFile(
                        node,
                        index,
                        files.length,
                        directoryNodes,
                        directoryMap
                    )
            );

        return this.applyGravity(
            [
                ...directoryNodes,
                ...fileNodes
            ],
            scene
        );

    }


    private layoutDirectories(
        directories: GalaxyNode[]
    ): Array<{
        x: number;
        y: number;
        z: number;
    }> {

        if (!directories.length) {
            return [];
        }

        const positions:
            Array<{
                x: number;
                y: number;
                z: number;
            }> = [];

        const directoryMap =
            new Map<string, GalaxyNode>();

        for (const directory of directories) {

            directoryMap.set(
                directory.path,
                directory
            );

        }

        const parentMap =
            new Map<string, GalaxyNode | undefined>();

        for (const directory of directories) {

            parentMap.set(
                directory.path,
                this.findParentDirectory(
                    directory,
                    directories,
                    directoryMap
                )
            );

        }

        const childrenMap =
            new Map<string, GalaxyNode[]>();

        for (const directory of directories) {

            const parent =
                parentMap.get(
                    directory.path
                );

            if (!parent) {
                continue;
            }

            const children =
                childrenMap.get(
                    parent.path
                ) ?? [];

            children.push(
                directory
            );

            childrenMap.set(
                parent.path,
                children
            );

        }

        const roots =
            directories.filter(
                directory =>
                    !parentMap.get(
                        directory.path
                    )
            );

        const rootCount =
            Math.max(
                1,
                roots.length
            );

        const columns =
            Math.max(
                1,
                Math.ceil(
                    Math.sqrt(
                        rootCount
                    )
                )
            );

        const rootSpacing = 700;

        const placed =
            new Map<string, {
                x: number;
                y: number;
                z: number;
            }>();

        for (
            let index = 0;
            index < roots.length;
            index++
        ) {

            const node =
                roots[index];

            const column =
                index % columns;

            const row =
                Math.floor(
                    index / columns
                );

            placed.set(
                node.path,
                {
                    x:
                        (
                            column -
                            (columns - 1) / 2
                        ) *
                        rootSpacing,

                    y:
                        (
                            row -
                            Math.floor(
                                (rootCount - 1) /
                                columns
                            ) / 2
                        ) *
                        rootSpacing,

                    z: 0
                }
            );

        }

        const queue =
            [...roots];

        while (queue.length) {

            const parent =
                queue.shift()!;

            const parentPosition =
                placed.get(
                    parent.path
                );

            if (!parentPosition) {
                continue;
            }

            const children =
                childrenMap.get(
                    parent.path
                ) ?? [];

            for (
                let index = 0;
                index < children.length;
                index++
            ) {

                const child =
                    children[index];

                const angle =
                    index *
                    1.0471975512;

                const radius =
                    230 +
                    Math.min(
                        180,
                        index * 12
                    );

                placed.set(
                    child.path,
                    {
                        x:
                            parentPosition.x +
                            Math.cos(angle) *
                            radius,

                        y:
                            parentPosition.y +
                            Math.sin(angle) *
                            radius,

                        z: 0
                    }
                );

                queue.push(
                    child
                );

            }

        }

        for (
            let index = 0;
            index < directories.length;
            index++
        ) {

            const node =
                directories[index];

            const position =
                placed.get(
                    node.path
                );

            positions.push(
                position ?? {
                    x:
                        (index % columns) *
                        rootSpacing,

                    y:
                        Math.floor(
                            index / columns
                        ) *
                        rootSpacing,

                    z: 0
                }
            );

        }

        return positions;

    }

    private layoutFile(
        node: GalaxyNode,
        index: number,
        totalFiles: number,
        directories: GalaxyNode[],
        directoryMap: Map<string, GalaxyNode>
    ): GalaxyNode {

        const parent =
            this.findParentDirectory(
                node,
                directories,
                directoryMap
            );

        if (parent) {

            const clusterFiles =
                Math.max(
                    1,
                    Math.ceil(
                        totalFiles /
                        Math.max(
                            1,
                            directories.length
                        )
                    )
                );

            const localIndex =
                index %
                clusterFiles;

            const angle =
                localIndex *
                2.3999632297;

            const radius =
                150 +
                Math.sqrt(
                    localIndex + 1
                ) *
                42;

            return {

                ...node,

                position: {

                    x:
                        parent.position.x +
                        Math.cos(angle) *
                        radius,

                    y:
                        parent.position.y +
                        Math.sin(angle) *
                        radius,

                    z: 0

                }

            };

        }

        const angle =
            index *
            2.3999632297;

        const radius =
            900 +
            Math.sqrt(
                index + 1
            ) *
            20;

        return {

            ...node,

            position: {

                x:
                    Math.cos(angle) *
                    radius,

                y:
                    Math.sin(angle) *
                    radius,

                z: 0

            }

        };

    }


    private findParentDirectory(
        node: GalaxyNode,
        directories: GalaxyNode[],
        directoryMap: Map<string, GalaxyNode>
    ): GalaxyNode | undefined {

        let current =
            node.path;

        while (current) {

            const separator =
                Math.max(
                    current.lastIndexOf("/"),
                    current.lastIndexOf("\\")
                );

            if (separator < 0) {
                break;
            }

            current =
                current.slice(
                    0,
                    separator
                );

            const exact =
                directoryMap.get(
                    current
                );

            if (exact) {
                return exact;
            }

            const nested =
                directories.find(
                    directory =>
                        directory.path === current
                );

            if (nested) {
                return nested;
            }

        }

        return undefined;

    }


    private applyGravity(
        nodes: GalaxyNode[],
        scene: GalaxyScene
    ): GalaxyNode[] {

        const nodeMap =
            new Map<string, GalaxyNode>();

        for (const node of nodes) {

            nodeMap.set(
                node.id,
                node
            );

        }

        const neighbours =
            new Map<string, GalaxyNode[]>();

        for (const node of nodes) {

            neighbours.set(
                node.id,
                []
            );

        }

        for (const edge of scene.edges) {

            const from =
                nodeMap.get(
                    edge.from
                );

            const to =
                nodeMap.get(
                    edge.to
                );

            if (!from || !to || from.id === to.id) {

                continue;

            }

            neighbours
                .get(from.id)!
                .push(to);

            neighbours
                .get(to.id)!
                .push(from);

        }

        return nodes.map(
            node => {

                const nodeNeighbours =
                    neighbours.get(
                        node.id
                    ) ?? [];

                if (!nodeNeighbours.length) {

                    return node;

                }

                let targetX = 0;
                let targetY = 0;

                for (
                    const neighbour
                    of nodeNeighbours
                ) {

                    targetX +=
                        neighbour.position.x;

                    targetY +=
                        neighbour.position.y;

                }

                targetX /=
                    nodeNeighbours.length;

                targetY /=
                    nodeNeighbours.length;

                const strength =
                    node.type === "file"
                        ? 0.025
                        : 0.01;

                let dx =
                    (
                        targetX -
                        node.position.x
                    ) *
                    strength;

                let dy =
                    (
                        targetY -
                        node.position.y
                    ) *
                    strength;

                const maxShift =
                    node.type === "file"
                        ? 24
                        : 12;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );

                if (
                    distance >
                    maxShift
                ) {

                    const scale =
                        maxShift /
                        distance;

                    dx *= scale;
                    dy *= scale;

                }

                return {

                    ...node,

                    position: {

                        x:
                            node.position.x +
                            dx,

                        y:
                            node.position.y +
                            dy,

                        z:
                            node.position.z ?? 0

                    }

                };

            }
        );

    }

}