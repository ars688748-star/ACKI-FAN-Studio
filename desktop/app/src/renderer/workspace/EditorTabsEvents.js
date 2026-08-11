import { WorkspaceController } from "./WorkspaceController.js";
import { EditorSession } from "./EditorSession.js";

let dragPath = "";
let dragTab = null;
let dragging = false;
let startX = 0;
let startY = 0;

function getTabsRoot(){
    return document.querySelector(".editor-tabs");
}

function resetDrag(){
    if(dragTab){
        dragTab.classList.remove("dragging");
    }

    dragPath = "";
    dragTab = null;
    dragging = false;
    startX = 0;
    startY = 0;
}

function getTabAtPoint(x,y){
    const root = getTabsRoot();

    if(!root){
        return null;
    }

    const tabs = [
        ...root.querySelectorAll(".editor-tab")
    ];

    return tabs.find(tab=>{
        if(tab.dataset.path === dragPath){
            return false;
        }

        const r = tab.getBoundingClientRect();

        return (
            x >= r.left &&
            x <= r.right &&
            y >= r.top &&
            y <= r.bottom
        );
    }) || null;
}

async function activateTab(path){
    if(!path){
        return;
    }

    const content =
        EditorSession.getContent(path);

    EditorSession.setActive(path);

    const { EditorHost } =
        await import("./EditorHost.js");

    const { MonacoHost } =
        await import("./MonacoHost.js");

    EditorHost.setFile(path);
    EditorHost.setContent(content);
    MonacoHost.setValue(content);

    document.dispatchEvent(
        new Event("workspace-refresh")
    );
}

export function wireEditorTabs(){

    document.onclick = async event=>{

        const close =
            event.target.closest("[data-close]");

        if(close){

            event.stopPropagation();

            const path =
                close.dataset.close;

            const wasActive =
                EditorSession.getActive() === path;

            EditorSession.close(path);

            if(wasActive){

                const next =
                    EditorSession.getActive();

                if(next){

                    await activateTab(next);

                }
                else{

                    WorkspaceController.clear();

                }

            }

            document.dispatchEvent(
                new Event("workspace-refresh")
            );

            return;
        }

        const tab =
            event.target.closest(".editor-tab");

        if(!tab){
            return;
        }

        if(dragging){
            return;
        }

        const path =
            tab.dataset.path;

        if(!path){
            return;
        }

        await activateTab(path);
    };


    document.onpointerdown = event=>{

        const label =
            event.target.closest(
                ".editor-tab-label[data-drag-handle]"
            );

        const tab =
            label?.closest(".editor-tab");

        const root =
            getTabsRoot();

        if(
            !label ||
            !tab ||
            !root ||
            !root.contains(tab)
        ){
            return;
        }

        dragPath =
            tab.dataset.path || "";

        if(!dragPath){
            return;
        }

        dragTab = tab;

        dragging = false;

        startX =
            event.clientX;

        startY =
            event.clientY;

        try{
            tab.setPointerCapture(
                event.pointerId
            );
        }
        catch{}
    };


    document.onpointermove = event=>{

        if(!dragTab || !dragPath){
            return;
        }

        const dx =
            event.clientX - startX;

        const dy =
            event.clientY - startY;

        if(!dragging){

            if(
                Math.abs(dx) < 6 &&
                Math.abs(dy) < 6
            ){
                return;
            }

            dragging = true;

            dragTab.classList.add(
                "dragging"
            );
        }

        const target =
            getTabAtPoint(
                event.clientX,
                event.clientY
            );

        if(!target){
            return;
        }

        const targetPath =
            target.dataset.path;

        if(!targetPath){
            return;
        }

        const rect =
            target.getBoundingClientRect();

        const before =
            event.clientX <
            rect.left +
            rect.width / 2;

        const tabs =
            EditorSession.getTabs();

        const fromIndex =
            tabs.findIndex(
                tab=>tab.path===dragPath
            );

        const targetIndex =
            tabs.findIndex(
                tab=>tab.path===targetPath
            );

        if(
            fromIndex < 0 ||
            targetIndex < 0 ||
            fromIndex === targetIndex
        ){
            return;
        }

        /*
         * Move the DOM immediately.
         * This keeps the pointer interaction stable.
         */
        if(before){

            if(
                dragTab.nextElementSibling !== target
            ){
                rootInsertBefore(
                    dragTab,
                    target
                );
            }

        }
        else{

            if(
                target.nextElementSibling !== dragTab
            ){
                rootInsertAfter(
                    dragTab,
                    target
                );
            }
        }

        /*
         * Synchronize the application state.
         */
        EditorSession.move(
            dragPath,
            targetPath,
            before
        );
    };


    document.onpointerup = event=>{

        if(!dragTab){
            return;
        }

        const wasDragging =
            dragging;

        resetDrag();

        if(wasDragging){

            document.dispatchEvent(
                new Event("workspace-refresh")
            );
        }
    };


    document.onpointercancel = ()=>{
        resetDrag();
    };
}


function rootInsertBefore(node,target){
    if(
        node &&
        target &&
        target.parentElement
    ){
        target.parentElement.insertBefore(
            node,
            target
        );
    }
}


function rootInsertAfter(node,target){
    if(
        node &&
        target &&
        target.parentElement
    ){
        target.parentElement.insertBefore(
            node,
            target.nextSibling
        );
    }
}
