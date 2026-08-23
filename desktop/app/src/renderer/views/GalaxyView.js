import { WorkspaceState } from "../workspace/WorkspaceState.js";

export class GalaxyView {

    constructor(){

        this.canvas = null;
        this.ctx = null;
        this.animation = null;
        this.resizeObserver = null;
        this.frameBusy = false;
        this.resizeFramePending = false;

    }

    render(){

        return `
<section class="galaxy-view" id="galaxy">

    <div class="galaxy-header">

        <div>
            <h1>ACKIOS Galaxy</h1>
            <p>Live architecture visualization</p>
        </div>

        <div class="galaxy-status" id="galaxy-status">
            Connecting...
        </div>

    </div>

    <div class="galaxy-stage">

        <canvas
            id="galaxy-canvas"
            class="galaxy-canvas">
        </canvas>

        <div
            id="galaxy-overlay"
            class="galaxy-overlay">

            <span>Initializing Galaxy...</span>

        </div>

    </div>

</section>
`;

    }

    async mount(){

        this.stop();

        this.canvas =
            document.getElementById(
                "galaxy-canvas"
            );

        if(!this.canvas){

            return;

        }

        this.ctx =
            this.canvas.getContext(
                "2d"
            );

        if(!this.ctx){

            return;

        }

        this.resize();

        this.resizeObserver =
            new ResizeObserver(
                ()=>{
                    this.resize();
                }
            );

        this.resizeObserver.observe(
            this.canvas.parentElement
        );

        const project =
            WorkspaceState.getProject();

        if(
            project &&
            window.ackios &&
            window.ackios.galaxy &&
            window.ackios.galaxy.loadArchitecture
        ){

            const currentFrame =
                await window.ackios.galaxy.getFrame();

            const currentNodes =
                currentFrame?.scene?.nodes?.length ?? 0;

            if(currentNodes === 0){

                await window.ackios.galaxy.loadArchitecture(
                    project
                );

            }

        }

        await this.updateFrame();

        this.start();

    }

    resize(){

        if(!this.canvas){

            return;

        }

        const rect =
            this.canvas.parentElement
                .getBoundingClientRect();

        const dpr =
            window.devicePixelRatio || 1;

        const width =
            Math.max(
                1,
                Math.floor(rect.width)
            );

        const height =
            Math.max(
                1,
                Math.floor(rect.height)
            );

        this.canvas.width =
            width * dpr;

        this.canvas.height =
            height * dpr;

        this.canvas.style.width =
            `${width}px`;

        this.canvas.style.height =
            `${height}px`;

        if(this.ctx){

            this.ctx.setTransform(
                dpr,
                0,
                0,
                dpr,
                0,
                0
            );

        }

        if(
            window.ackios &&
            window.ackios.galaxy
        ){

            window.ackios.galaxy
                .resize(
                    width,
                    height
                )
                .catch(
                    ()=>{}
                );

        }

        if(!this.resizeFramePending){

            this.resizeFramePending = true;

            requestAnimationFrame(
                async ()=>{

                    this.resizeFramePending = false;

                    await this.updateFrame();

                }
            );

        }

    }

    start(){

        return;

    }

    stop(){

        if(this.animation){

            clearTimeout(
                this.animation
            );

            this.animation = null;

        }

        if(this.resizeObserver){

            this.resizeObserver.disconnect();

            this.resizeObserver = null;

        }

    }

    async updateFrame(){

        if(
            this.frameBusy ||
            !window.ackios ||
            !window.ackios.galaxy
        ){

            return;

        }

        this.frameBusy = true;

        try{

            const frame =
                await window.ackios
                    .galaxy
                    .getFrame();

            if(frame){

                this.draw(
                    frame
                );

                this.updateStatus(
                    frame
                );

            }

        }
        catch(error){

            this.updateStatus(
                null,
                error
            );

        }
        finally{

            this.frameBusy = false;

        }

    }

    updateStatus(
        frame,
        error
    ){

        const status =
            document.getElementById(
                "galaxy-status"
            );

        const overlay =
            document.getElementById(
                "galaxy-overlay"
            );

        if(!status){

            return;

        }

        if(error){

            status.textContent =
                "Galaxy connection error";

            if(overlay){

                overlay.innerHTML =
                    "<span>Galaxy runtime unavailable</span>";

            }

            return;

        }

        if(!frame){

            status.textContent =
                "Waiting for frame";

            return;

        }

        const nodes =
            frame.scene?.nodes?.length ?? 0;

        const edges =
            frame.scene?.edges?.length ?? 0;

        status.textContent =
            `LIVE • ${nodes} nodes • ${edges} edges`;

        if(overlay){

            overlay.style.display =
                nodes > 0
                    ? "none"
                    : "flex";

        }

    }

    draw(frame){

        if(
            !this.ctx ||
            !this.canvas
        ){

            return;

        }

        const width =
            this.canvas.clientWidth;

        const height =
            this.canvas.clientHeight;

        this.ctx.clearRect(
            0,
            0,
            width,
            height
        );

        this.drawBackground(
            width,
            height
        );

        const scene =
            frame.scene || {};

        const visualScene =
            frame.visualScene || {};

        const nodes =
            visualScene.nodes ||
            scene.nodes ||
            [];

        const edges =
            visualScene.edges ||
            scene.edges ||
            [];

        const camera =
            frame.camera || {};

        const zoom =
            Number(camera.zoom) || 1;

        const position =
            camera.position || {};

        const offsetX =
            Number(position.x) || 0;

        const offsetY =
            Number(position.y) || 0;

        const centerX =
            width / 2;

        const centerY =
            height / 2;

        const pointMap =
            new Map();

        for(const node of nodes){

            const source =
                node.position ||
                node.source?.position ||
                {};

            const x =
                centerX +
                ((Number(source.x) || 0) - offsetX) *
                zoom;

            const y =
                centerY +
                ((Number(source.y) || 0) - offsetY) *
                zoom;

            pointMap.set(
                node.id,
                {
                    x,
                    y
                }
            );

        }

        this.drawEdges(
            edges,
            pointMap
        );

        this.drawNodes(
            nodes,
            pointMap
        );

    }

    drawBackground(
        width,
        height
    ){

        const gradient =
            this.ctx.createRadialGradient(
                width / 2,
                height / 2,
                0,
                width / 2,
                height / 2,
                Math.max(
                    width,
                    height
                ) * 0.75
            );

        gradient.addColorStop(
            0,
            "#172033"
        );

        gradient.addColorStop(
            1,
            "#05070d"
        );

        this.ctx.fillStyle =
            gradient;

        this.ctx.fillRect(
            0,
            0,
            width,
            height
        );

        this.ctx.fillStyle =
            "rgba(255,255,255,0.35)";

        for(
            let i = 0;
            i < 180;
            i++
        ){

            const x =
                (i * 7919) %
                Math.max(
                    1,
                    width
                );

            const y =
                (i * 6271) %
                Math.max(
                    1,
                    height
                );

            const size =
                i % 11 === 0
                    ? 1.5
                    : 0.7;

            this.ctx.beginPath();

            this.ctx.arc(
                x,
                y,
                size,
                0,
                Math.PI * 2
            );

            this.ctx.fill();

        }

    }

    drawEdges(
        edges,
        pointMap
    ){

        this.ctx.lineWidth = 1;

        for(const edge of edges){

            const from =
                pointMap.get(
                    edge.from
                );

            const to =
                pointMap.get(
                    edge.to
                );

            if(!from || !to){

                continue;

            }

            this.ctx.beginPath();

            this.ctx.moveTo(
                from.x,
                from.y
            );

            this.ctx.lineTo(
                to.x,
                to.y
            );

            this.ctx.strokeStyle =
                edge.active === false
                    ? "rgba(100,110,130,0.12)"
                    : "rgba(110,150,210,0.32)";

            this.ctx.stroke();

        }

    }

    drawNodes(
        nodes,
        pointMap
    ){

        for(const node of nodes){

            const point =
                pointMap.get(
                    node.id
                );

            if(!point){

                continue;

            }

            const radius =
                Math.max(
                    3,
                    Number(node.radius) || 5
                );

            this.ctx.beginPath();

            this.ctx.arc(
                point.x,
                point.y,
                radius,
                0,
                Math.PI * 2
            );

            this.ctx.fillStyle =
                node.selected
                    ? "#ffffff"
                    : "#63b3ff";

            this.ctx.shadowBlur =
                node.selected
                    ? 18
                    : 8;

            this.ctx.shadowColor =
                "#63b3ff";

            this.ctx.fill();

            this.ctx.shadowBlur = 0;

        }

    }

}