import "./workspace/MonacoEnvironment.js";
import { AppShell } from "./shell/AppShell.js";
import { Sidebar } from "./components/Sidebar.js";
import { StatusBar } from "./components/StatusBar.js";
import { ViewHost } from "./ViewHost.js";
import { Router } from "./router/Router.js";

import { WorkspaceView } from "./views/WorkspaceView.js";
import { ProjectTree } from "./workspace/ProjectTree.js";
import { TreeBuilder } from "./workspace/TreeBuilder.js";
import { WorkspaceState } from "./workspace/WorkspaceState.js";
import { EditorSession } from "./workspace/EditorSession.js";

import {
    openWorkspace,
    createWorkspace,
    listWorkspace,
    getRecentProjects
} from "./workspace/WorkspaceApi.js";

import { WorkspaceController } from "./workspace/WorkspaceController.js";
import { wireProjectTree } from "./workspace/TreeEvents.js";
import { wireEditorTabs } from "./workspace/EditorTabsEvents.js";

const router = new Router();
const views = new ViewHost();

document.body.innerHTML =
    new AppShell().render();

document.getElementById("sidebar").innerHTML =
    new Sidebar().render();

document.getElementById("statusbar").innerHTML =
    new StatusBar().render();

const workspace =
    document.getElementById("workspace");

function wireTree(){

    wireProjectTree();

}
function wireWorkspace(){

    const openButton =
        document.getElementById("open-project");


    if(openButton){

        openButton.onclick =
            openProject;

    }



    const createButton =
        document.getElementById("create-project");


    if(createButton){

        createButton.onclick =
            createProject;

    }



    const welcomeOpen =
        document.getElementById("welcome-open-project");


    if(welcomeOpen){

        welcomeOpen.onclick =
            openProject;

    }



    const welcomeCreate =
        document.getElementById("welcome-create-project");


    if(welcomeCreate){

        welcomeCreate.onclick =
            createProject;

    }

}


async function loadRecentProjects(){

    const data =
        await getRecentProjects();




    const container =
        document.getElementById(
            "recent-project-list"
        );


    if(!container){

        return;

    }


    if(!data.projects.length){

        container.innerHTML =
            "No recent projects";

        return;

    }


    container.innerHTML =
        data.projects.map(project => `

            <div class="recent-project-card">

                <h3>
                    РЎР‚РЎСџРІР‚СљР С“ ${project.name ?? project.path.split("\\").pop()}
                </h3>

                <p>
                    Type:
                    ${project.type ?? "unknown"}
                </p>


                <p>
                    Files:
                    ${project.fileCount ?? 0}
                </p>


                <p>
                    Last opened:
                    ${new Date(project.openedAt).toLocaleString()}
                </p>

                <button
                    class="recent-project"
                    data-path="${project.path}">
                    Open Project
                </button>

            </div>

        `).join("");


    document
    .querySelectorAll(".recent-project")
    .forEach(button=>{

        button.onclick = async()=>{

            await loadWorkspace(
                button.dataset.path
            );

        };

    });

}

async function renderCurrent(){

    if(router.current() === "workspace"){

        EditorSession.restore();

        ProjectTree.setTree(
            WorkspaceState.getTree()
        );

    }

    workspace.innerHTML =
        await views.render(
            router.current()
        );

    await views.mount(
        router.current()
    );

    if(router.current() === "workspace"){

        await WorkspaceController.initialize();

    }

    wireWorkspace();
    wireTree();
    wireEditorTabs();

    loadRecentProjects();

}

async function openProject(){

    const path =
        await openWorkspace();

    if(!path){
        return;
    }

    await loadWorkspace(path);

}

async function createProject(){

    const path =
        await createWorkspace();

    if(!path){

        return;

    }

    await loadWorkspace(path);

}

async function loadWorkspace(path){

    WorkspaceState.setProject(path);

    WorkspaceView.setProject(path);

if(
    window.ackios &&
    window.ackios.universe &&
    window.ackios.universe.loadProject
){

    await window.ackios.universe.loadProject(
        path
    );

    document.dispatchEvent(
        new Event("universe-refresh")
    );

}

    const files =
        await listWorkspace(path);

    const tree =
        TreeBuilder.build(files,path);

    ProjectTree.setTree(tree);

    router.navigate(
        "workspace"
    );

    renderCurrent();

}


async function refreshWorkspaceChrome(){

    if(router.current() !== "workspace"){
        return;
    }

    const {
        EditorTabs
    } = await import(
        "./workspace/EditorTabs.js"
    );

    const tabs =
        workspace.querySelector(
            ".editor-tabs"
        );

    if(tabs){

        const parent =
            tabs.parentElement;

        const renderedTabs =
            new EditorTabs().render();

        const wrapper =
            document.createElement("div");

        wrapper.innerHTML =
            renderedTabs.trim();

        const nextTabs =
            wrapper.firstElementChild;

        if(nextTabs){

            tabs.replaceWith(
                nextTabs
            );

        }

    }

    const editorFile =
        workspace.querySelector(
            ".editor-file"
        );

    if(editorFile){

        editorFile.textContent =
            EditorSession.getActive()
                ? EditorSession
                    .getActive()
                    .split(/[\\/]/)
                    .pop()
                : "No file selected";

    }

}
document.addEventListener(
    "workspace-refresh",
    ()=>{
        refreshWorkspaceChrome();
    }
);

document
.querySelectorAll("[data-view]")
.forEach(item=>{

    item.onclick=()=>{

        router.navigate(
            item.dataset.view
        );

        renderCurrent();

    };

});



















document.addEventListener("keydown", async event=>{

    if(event.ctrlKey && event.key === "s"){

        event.preventDefault();

        await WorkspaceController.save();

    }

});