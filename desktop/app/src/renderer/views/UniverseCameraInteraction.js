export class UniverseCameraInteraction {

    constructor(){

        this.canvas = null;

        this.state = {

            zoom: 1,

            panX: 0,

            panY: 0

        };

        this.selectedId = null;

        this.dragging = false;

        this.lastX = 0;

        this.lastY = 0;

        this.pointerDownX = 0;

        this.pointerDownY = 0;

        this.moved =
            false;

        this.handlers = {};

    }


    getState(){

        return {

            zoom: this.state.zoom,

            panX: this.state.panX,

            panY: this.state.panY,

            selectedId: this.selectedId

        };

    }


    attach(
        canvas,
        onChange
    ){

        this.detach();

        this.canvas = canvas;

        if(
            typeof onChange === "object" &&
            onChange !== null
        ){

            this.handlers.onChange =
                typeof onChange.onChange ===
                "function"
                    ? onChange.onChange
                    : () => {};

            this.handlers.onClick =
                typeof onChange.onClick ===
                "function"
                    ? onChange.onClick
                    : null;

        }
        else {

            this.handlers.onChange =
                typeof onChange === "function"
                    ? onChange
                    : () => {};

            this.handlers.onClick =
                null;

        }


        this.handlers.wheel =
            (event) => {

                event.preventDefault();

                const factor =
                    event.deltaY < 0
                        ? 1.1
                        : 0.9;

                this.state.zoom =
                    Math.min(
                        8,
                        Math.max(
                            0.2,
                            this.state.zoom * factor
                        )
                    );

                this.emit();

            };


        this.handlers.mouseDown =
            (event) => {

                if(event.button !== 0){

                    return;

                }

                this.dragging = true;

                this.moved =
                    false;

                this.pointerDownX =
                    event.clientX;

                this.pointerDownY =
                    event.clientY;

                this.lastX =
                    event.clientX;

                this.lastY =
                    event.clientY;

                this.canvas.style.cursor =
                    "grabbing";

            };


        this.handlers.mouseMove =
            (event) => {

                if(!this.dragging){

                    return;

                }

                const dx =
                    event.clientX -
                    this.lastX;

                const dy =
                    event.clientY -
                    this.lastY;

                this.lastX =
                    event.clientX;

                this.lastY =
                    event.clientY;

                if(
                    Math.abs(
                        event.clientX -
                        this.pointerDownX
                    ) > 4 ||
                    Math.abs(
                        event.clientY -
                        this.pointerDownY
                    ) > 4
                ){

                    this.moved =
                        true;

                }

                this.state.panX += dx;

                this.state.panY += dy;

                this.emit();

            };


        this.handlers.mouseUp =
            (event) => {

                if(
                    !this.dragging
                ){

                    return;

                }

                const wasClick =
                    !this.moved;

                this.dragging =
                    false;

                if(this.canvas){

                    this.canvas.style.cursor =
                        "grab";

                }

                if(
                    wasClick &&
                    typeof this.handlers.onClick ===
                    "function"
                ){

                    this.handlers.onClick(
                        event
                    );

                }

            };


        canvas.addEventListener(
            "wheel",
            this.handlers.wheel,
            { passive: false }
        );

        canvas.addEventListener(
            "mousedown",
            this.handlers.mouseDown
        );

        window.addEventListener(
            "mousemove",
            this.handlers.mouseMove
        );

        window.addEventListener(
            "mouseup",
            this.handlers.mouseUp
        );

        canvas.style.cursor =
            "grab";

    }


    detach(){

        if(!this.canvas){

            return;

        }

        this.canvas.removeEventListener(
            "wheel",
            this.handlers.wheel
        );

        this.canvas.removeEventListener(
            "mousedown",
            this.handlers.mouseDown
        );

        window.removeEventListener(
            "mousemove",
            this.handlers.mouseMove
        );

        window.removeEventListener(
            "mouseup",
            this.handlers.mouseUp
        );

        this.canvas.style.cursor =
            "";

        this.canvas = null;

        this.handlers = {};

        this.dragging = false;

    }


    setSelected(
        id
    ){

        this.selectedId =
            id ?? null;

        this.emit();

    }


    emit(){

        if(
            typeof this.handlers.onChange ===
            "function"
        ){

            this.handlers.onChange(
                this.getState()
            );

        }

    }

}
