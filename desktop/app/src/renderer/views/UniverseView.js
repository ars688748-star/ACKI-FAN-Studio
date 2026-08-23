import { UniverseCameraInteraction } from "./UniverseCameraInteraction.js";

export class UniverseView {

    constructor(){

        this.canvas = null;

        this.context = null;

        this.animationFrame = null;

        this.running = false;

        this.universe = null;

        this.cameraInteraction = new UniverseCameraInteraction();

        this.cameraState = this.cameraInteraction.getState();

        this.universeRefreshHandler = async () => {

            try {

                if(
                    window.ackios &&
                    window.ackios.universe &&
                    typeof window.ackios.universe.getUniverse === "function"
                ){

                    this.universe =
                        await window.ackios.universe.getUniverse();

                    if(this.universe){

                        this.renderUniverse(
                            this.universe.objects ??
                            this.universe
                        );

                    }

                }

            }
            catch(error){

                console.error(
                    "Universe refresh error:",
                    error
                );

            }

        };

    }


    render(){

        return `

<section class="universe-view" id="universe">

    <div class="universe-header">

        <div>

            <h1>ACKIOS Universe</h1>

            <p>
                Living project system
            </p>

        </div>

        <div
            class="universe-status"
            id="universe-status">

            Initializing Universe...

        </div>

    </div>


    <div class="universe-stage">

        <canvas
            id="universe-canvas"
            class="universe-canvas">
        </canvas>

        <div
            id="universe-overlay"
            class="universe-overlay">

            <span>
                Loading project universe...
            </span>

        </div>

    </div>

</section>

`;

    }


    async mount(){

        this.stop();

        this.canvas =
            document.getElementById(
                "universe-canvas"
            );

        if(!this.canvas){

            return;

        }

        this.context =
            this.canvas.getContext(
                "2d"
            );

        if(!this.context){

            return;

        }

        this.resize();

        this.cameraInteraction.attach(
            this.canvas,
            {
                onChange:
                    state => {

                        this.cameraState =
                            state;

                        if(this.universe){

                            this.renderUniverse(
                                this.universe.objects ??
                                this.universe
                            );

                        }

                    },

                onSelect:
                    event => {

                        this.selectObjectAt(
                            event.clientX,
                            event.clientY
                        );

                    }

            }
        );

        this.resizeHandler =
            () => this.resize();

        window.addEventListener(
            "resize",
            this.resizeHandler
        );

        document.addEventListener(
            "universe-refresh",
            this.universeRefreshHandler
        );


        try {

            if(
                window.ackios &&
                window.ackios.universe
            ){

                this.universe =
                    await window.ackios.universe.getUniverse();

                const initialFrame =
                    await window.ackios.universe.update();

                if(
                    initialFrame &&
                    Array.isArray(
                        initialFrame.objects
                    )
                ){

                    this.renderUniverse(
                        initialFrame.objects
                    );

                }

                await window.ackios.universe.start();

                this.setStatus(
                    "LIVE"
                );

                this.setOverlay(
                    ""
                );

                this.start();

            }
            else {

                this.setStatus(
                    "UNAVAILABLE"
                );

                this.setOverlay(
                    "Universe runtime unavailable"
                );

            }

        }
        catch(error){

            console.error(
                "Universe connection error:",
                error
            );

            this.setStatus(
                "ERROR"
            );

            this.setOverlay(
                "Universe connection error"
            );

        }

    }


    resize(){

        if(!this.canvas){

            return;

        }

        const rect =
            this.canvas.parentElement
                ?.getBoundingClientRect();

        if(!rect){

            return;

        }

        const dpr =
            window.devicePixelRatio || 1;

        this.canvas.width =
            Math.max(
                1,
                Math.floor(
                    rect.width * dpr
                )
            );

        this.canvas.height =
            Math.max(
                1,
                Math.floor(
                    rect.height * dpr
                )
            );

        this.canvas.style.width =
            `${rect.width}px`;

        this.canvas.style.height =
            `${rect.height}px`;

        if(this.context){

            this.context.setTransform(
                dpr,
                0,
                0,
                dpr,
                0,
                0
            );

        }

    }


    start(){

        if(this.running){

            return;

        }

        this.running = true;

        const frame = async () => {

            if(!this.running){

                return;

            }

            try {

                if(this.universe){

                    const updated =
                        window.ackios &&
                        window.ackios.universe &&
                        typeof window.ackios.universe.update === "function"
                            ? await window.ackios.universe.update()
                            : null;

                    const renderObjects =
                        updated &&
                        Array.isArray(updated.objects)
                            ? updated.objects
                            : (
                                updated &&
                                Array.isArray(updated.renderedObjects)
                                    ? updated.renderedObjects
                                    : (
                                        this.universe.objects ??
                                        this.universe
                                    )
                            );

                    if(
                        updated &&
                        Array.isArray(updated.objects)
                    ){

                        this.universe = {
                            ...this.universe,
                            objects: updated.objects
                        };

                    }

                    if(
                        window.__ACKIOS_UNIVERSE_DEBUG__ &&
                        Array.isArray(renderObjects)
                    ){

                        console.log(
                            "[ACKIOS Universe Render Frame]",
                            renderObjects.map(
                                object => ({
                                    id:
                                        object?.id,

                                    position: {
                                        x:
                                            Number(object?.position?.x) || 0,

                                        y:
                                            Number(object?.position?.y) || 0,

                                        z:
                                            Number(object?.position?.z) || 0
                                    }
                                })
                            )
                        );

                    }

                    this.renderUniverse(
                        renderObjects
                    );

                }

            }
            catch(error){

                console.error(
                    "Universe live render error:",
                    error
                );

            }

            if(this.running){

                this.animationFrame =
                    requestAnimationFrame(
                        frame
                    );

            }

        };

        frame();

    }


    stop(){

        this.running = false;

        if(this.cameraInteraction){

            this.cameraInteraction.detach();

        }

        if(this.animationFrame){

            cancelAnimationFrame(
                this.animationFrame
            );

            this.animationFrame = null;

        }

        if(
            window.ackios &&
            window.ackios.universe
        ){

            window.ackios.universe
                .stop()
                .catch(
                    () => {}
                );

        }

        if(this.resizeHandler){

            window.removeEventListener(
                "resize",
                this.resizeHandler
            );

        }

        if(this.universeRefreshHandler){

            document.removeEventListener(
                "universe-refresh",
                this.universeRefreshHandler
            );

        }

    }


    renderUniverse(
        renderObjects
    ){

        if(
            !this.context ||
            !this.canvas
        ){

            return;

        }


        const rect =
            this.canvas.parentElement
                ?.getBoundingClientRect();

        if(!rect){

            return;

        }


        const width =
            rect.width;

        const height =
            rect.height;


        this.context.clearRect(
            0,
            0,
            width,
            height
        );


        this.context.fillStyle =
            "rgba(5, 8, 18, 1)";

        this.context.fillRect(
            0,
            0,
            width,
            height
        );


        if(!Array.isArray(renderObjects)){

            return;

        }


        const centerX =
            width / 2 +
            (this.cameraState.panX || 0);

        const centerY =
            height / 2 +
            (this.cameraState.panY || 0);


        let maxDistance = 1;

        for(
            const object of renderObjects
        ){

            const position =
                object.position || {
                    x: 0,
                    y: 0,
                    z: 0
                };

            const distance =
                Math.sqrt(
                    Math.pow(
                        Number(position.x) || 0,
                        2
                    ) +
                    Math.pow(
                        Number(position.y) || 0,
                        2
                    )
                );

            if(distance > maxDistance){

                maxDistance = distance;

            }

            if(object.orbit){

                const orbitRadius =
                    Number(
                        object.orbit.radius
                    ) || 0;

                if(
                    orbitRadius >
                    maxDistance
                ){

                    maxDistance =
                        orbitRadius;

                }

            }

        }

        const fitPadding = 0.82;

        const baseScale =
            (
                Math.min(
                    width,
                    height
                ) *
                fitPadding
            ) /
            (
                maxDistance * 2
            );

        const scale =
            Math.max(
                0.05,
                Math.min(
                    4,
                    baseScale
                )
            ) *
            (this.cameraState.zoom || 1);

        this.renderScale =
            scale;


        const objects =
            renderObjects;

        const renderOrder =
            [...objects].sort(
                (a, b) => {

                    const az =
                        Number(
                            a?.position?.z
                        ) || 0;

                    const bz =
                        Number(
                            b?.position?.z
                        ) || 0;

                    return az - bz;

                }
            );


        for(
            const object of objects
        ){

            if(
                object.orbit &&
                object.type !== "star"
            ){

                this.renderOrbit(
                    object,
                    centerX,
                    centerY,
                    scale
                );

            }

        }





        for(
            const object of renderOrder
        ){

            this.renderRelationship(
                object,
                objects,
                centerX,
                centerY,
                scale
            );

        }


        for(
            const object of renderOrder
        ){

            this.renderObject(
                object,
                centerX,
                centerY,
                scale
            );

        }

    }


    renderOrbit(
        object,
        centerX,
        centerY,
        scale
    ){

        if(
            !this.context ||
            !object.orbit
        ){

            return;

        }


        const parent =
            object.parentId
                ? this.universe?.objects?.find(
                    candidate =>
                        candidate.id === object.parentId
                )
                : null;

        const parentPosition =
            parent?.position || {
                x: 0,
                y: 0,
                z: 0
            };


        const radius =
            Math.max(
                4,
                Number(object.orbit.radius || 0) *
                scale
            );


        const x =
            centerX +
            ((parentPosition.x || 0) * scale);

        const y =
            centerY +
            ((parentPosition.y || 0) * scale);


        this.context.save();

        this.context.globalAlpha =
            0.22;

        this.context.beginPath();

        this.context.ellipse(
            x,
            y,
            radius,
            radius * 0.55,
            0,
            0,
            Math.PI * 2
        );

        this.context.strokeStyle =
            "#7d8ca8";

        this.context.lineWidth =
            1;

        this.context.stroke();

        this.context.restore();

    }


    renderRelationship(
        object,
        objects,
        centerX,
        centerY,
        scale
    ){

        if(
            !object.parentId ||
            !this.context
        ){

            return;

        }


        const parent =
            objects.find(
                candidate =>
                    candidate.id ===
                    object.parentId
            );


        if(!parent){

            return;

        }


        const childPosition =
            object.position || {
                x: 0,
                y: 0,
                z: 0
            };

        const parentPosition =
            parent.position || {
                x: 0,
                y: 0,
                z: 0
            };


        const childX =
            centerX +
            ((childPosition.x || 0) * scale);

        const childY =
            centerY +
            ((childPosition.y || 0) * scale);

        const parentX =
            centerX +
            ((parentPosition.x || 0) * scale);

        const parentY =
            centerY +
            ((parentPosition.y || 0) * scale);


        this.context.save();

        this.context.globalAlpha =
            0.18;

        this.context.beginPath();

        this.context.moveTo(
            parentX,
            parentY
        );

        this.context.lineTo(
            childX,
            childY
        );

        this.context.strokeStyle =
            "#8294b5";

        this.context.lineWidth =
            1;

        this.context.stroke();

        this.context.restore();

    }


    projectUniversePosition(
        position,
        centerX,
        centerY,
        scale
    ){

        const x =
            Number(position?.x) || 0;

        const y =
            Number(position?.y) || 0;

        const z =
            Number(position?.z) || 0;

        const cameraDistance =
            600;

        const depth =
            Math.max(
                0.15,
                Math.min(
                    4,
                    cameraDistance /
                    Math.max(
                        1,
                        cameraDistance - z
                    )
                )
            );

        return {

            x:
                centerX +
                x *
                scale *
                depth,

            y:
                centerY +
                y *
                scale *
                depth,

            z,

            depth

        };

    }

    renderObject(
        object,
        centerX,
        centerY,
        scale
    ){

        const position =
            object.position || {
                x: 0,
                y: 0,
                z: 0
            };

        const projected =
            this.projectUniversePosition(
                position,
                centerX,
                centerY,
                scale
            );

        const x =
            projected.x;

        const y =
            projected.y;

        const depth =
            projected.depth;

        if(
            object?.id &&
            window.__ACKIOS_UNIVERSE_DEBUG__ &&
            Array.isArray(window.__ACKIOS_UNIVERSE_TRACE__) &&
            window.__ACKIOS_UNIVERSE_TRACE__.includes(object.id)
        ){

            window.__ACKIOS_UNIVERSE_TRACE_FRAME__ =
                (window.__ACKIOS_UNIVERSE_TRACE_FRAME__ || 0) + 1;

            console.log(
                "[ACKIOS Universe Target Trace]",
                {
                    frame:
                        window.__ACKIOS_UNIVERSE_TRACE_FRAME__,

                    id:
                        object.id,

                    position: {
                        x: Number(position?.x) || 0,
                        y: Number(position?.y) || 0,
                        z: Number(position?.z) || 0
                    },

                    projected: {
                        x: Number(projected?.x) || 0,
                        y: Number(projected?.y) || 0
                    },

                    scale:
                        Number(scale) || 0,

                    depth:
                        Number(depth) || 0
                }
            );

        }


        const importance =
            Number(object.scale) || 1;


        const radius =
            Math.max(
                3,
                Math.min(
                    28,
                    (
                        4 +
                        importance * 2
                    ) *
                    depth
                )
            );


        const type =
            object.type || "planet";

        const health =
            object.health || "healthy";

        const severity =
            object.severity || "low";

        const activity =
            Math.max(
                0,
                Math.min(
                    1,
                    Number(object.activity) || 0
                )
            );

        const pulse =
            object.pulse === true;

        const selected =
            object.id ===
            this.cameraState.selectedId;


        this.context.save();


        if(
            type === "comet" &&
            object.trail === true
        ){

            this.context.globalAlpha =
                0.45;

            this.context.beginPath();

            this.context.moveTo(
                x - radius * 5,
                y - radius * 2
            );

            this.context.lineTo(
                x,
                y
            );

            this.context.strokeStyle =
                "#8ee7ff";

            this.context.lineWidth =
                Math.max(
                    1,
                    radius / 3
                );

            this.context.stroke();

        }


        if(type === "star"){

            const glowRadius =
                radius *
                (
                    2.5 +
                    activity
                );


            const gradient =
                this.context.createRadialGradient(
                    x,
                    y,
                    radius * 0.2,
                    x,
                    y,
                    glowRadius
                );


            gradient.addColorStop(
                0,
                "rgba(255,245,170,0.95)"
            );

            gradient.addColorStop(
                0.35,
                "rgba(245,197,66,0.45)"
            );

            gradient.addColorStop(
                1,
                "rgba(245,197,66,0)"
            );


            this.context.globalAlpha =
                1;

            this.context.fillStyle =
                gradient;

            this.context.beginPath();

            this.context.arc(
                x,
                y,
                glowRadius,
                0,
                Math.PI * 2
            );

            this.context.fill();

        }


        const drawRadius =
            radius *
            (
                pulse
                    ? 1 + activity * 0.25
                    : 1
            );


        this.context.globalAlpha =
            health === "critical"
                ? 1
                : health === "warning"
                    ? 0.9
                    : 0.75 +
                        activity * 0.25;


        this.context.beginPath();

        this.context.arc(
            x,
            y,
            drawRadius,
            0,
            Math.PI * 2
        );


        this.context.fillStyle =
            type === "star"
                ? "#f5c542"
                : type === "planet"
                    ? "#4da6ff"
                    : type === "moon"
                        ? "#b8bec8"
                        : type === "comet"
                            ? "#8ee7ff"
                            : "#8b7cff";


        this.context.fill();


        const stateColor =
            health === "critical" ||
            severity === "critical"
                ? "#ff4d5a"
                : health === "warning" ||
                  severity === "high"
                    ? "#f5c542"
                    : severity === "medium"
                        ? "#8ee7ff"
                        : null;


        if(stateColor){

            this.context.globalAlpha =
                1;

            this.context.beginPath();

            this.context.arc(
                x,
                y,
                drawRadius +
                    5 +
                    (
                        pulse
                            ? activity * 4
                            : 0
                    ),
                0,
                Math.PI * 2
            );

            this.context.strokeStyle =
                stateColor;

            this.context.lineWidth =
                2;

            this.context.stroke();

        }


        if(selected){

            this.context.globalAlpha =
                1;

            this.context.beginPath();

            this.context.arc(
                x,
                y,
                drawRadius + 9,
                0,
                Math.PI * 2
            );

            this.context.strokeStyle =
                "#ffffff";

            this.context.lineWidth =
                2;

            this.context.stroke();

        }


        this.context.restore();

    }

    selectObjectAt(
        clientX,
        clientY
    ){

        if(
            !this.canvas ||
            !this.universe
        ){

            return;

        }

        const objects =
            this.universe.objects ??
            this.universe;

        if(!Array.isArray(objects)){

            return;

        }

        const rect =
            this.canvas.getBoundingClientRect();

        const width =
            rect.width;

        const height =
            rect.height;

        if(
            width <= 0 ||
            height <= 0
        ){

            return;

        }

        const scale =
            Number(this.renderScale) || 1;

        const centerX =
            width / 2 +
            (this.cameraState.panX || 0);

        const centerY =
            height / 2 +
            (this.cameraState.panY || 0);

        const localX =
            clientX -
            rect.left;

        const localY =
            clientY -
            rect.top;

        const worldX =
            (localX - centerX) /
            scale;

        const worldY =
            (localY - centerY) /
            scale;

        let selected =
            null;

        let selectedDistance =
            Number.POSITIVE_INFINITY;

        for(
            const object of objects
        ){

            if(!object){

                continue;

            }

            const position =
                object.position || {
                    x: 0,
                    y: 0
                };

            const objectX =
                Number(position.x) || 0;

            const objectY =
                Number(position.y) || 0;

            const dx =
                worldX -
                objectX;

            const dy =
                worldY -
                objectY;

            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );

            const importance =
                Number(object.scale) || 1;

            const radius =
                Math.max(
                    3,
                    Math.min(
                        28,
                        4 + importance * 2
                    )
                );

            const hitRadius =
                (
                    radius +
                    8
                ) /
                scale;

            if(
                distance <= hitRadius &&
                distance < selectedDistance
            ){

                selected =
                    object;

                selectedDistance =
                    distance;

            }

        }

        this.cameraState = {
            ...this.cameraState,
            selectedId:
                selected
                    ? selected.id
                    : null
        };

        this.renderUniverse(
            objects
        );

        document.dispatchEvent(
            new CustomEvent(
                "universe-object-selected",
                {
                    detail:
                        selected
                            ? {
                                id: selected.id,
                                object: selected
                            }
                            : null
                }
            )
        );

    }

    setStatus(
        value
    ){

        const element =
            document.getElementById(
                "universe-status"
            );

        if(element){

            element.textContent =
                value;

        }

    }


    setOverlay(
        value
    ){

        const element =
            document.getElementById(
                "universe-overlay"
            );

        if(!element){

            return;

        }

        element.innerHTML =
            value
                ? `<span>${value}</span>`
                : "";

    }

}
