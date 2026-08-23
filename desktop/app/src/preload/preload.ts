import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld(

    "ackios",

    {

        ping(){

            return ipcRenderer.invoke(
                "runtime:ping"
            );

        },

        openWorkspace(){

            return ipcRenderer.invoke(
                "workspace:open"
            );

        },

        createWorkspace(){

            return ipcRenderer.invoke(
                "workspace:create"
            );

        },

        getRecentProjects(){

            return ipcRenderer.invoke(
                "workspace:recent"
            );

        },

        listWorkspace(path:string){

            return ipcRenderer.invoke(
                "workspace:list",
                path
            );

        },

        readFile(path:string){

            console.log(
                "PRELOAD READ =",
                path
            );

            return ipcRenderer.invoke(
                "workspace:read",
                path
            );

        },

        writeFile(
            path:string,
            content:string
        ){

            console.log(
                "PRELOAD WRITE =",
                path
            );

            return ipcRenderer.invoke(
                "workspace:write",
                path,
                content
            );

        },

        brain: {

            getState(){

                return ipcRenderer.invoke(
                    "brain:state"
                );

            },

            getRuntime(){

                return ipcRenderer.invoke(
                    "brain:runtime"
                );

            }

        },

        galaxy: {

            getState(){

                return ipcRenderer.invoke(
                    "galaxy:get-state"
                );

            },

            getFrame(){

                return ipcRenderer.invoke(
                    "galaxy:get-frame"
                );

            },

            loadArchitecture(
                root:string
            ){

                return ipcRenderer.invoke(
                    "galaxy:load-architecture",
                    root
                );

            },

            resize(
                width:number,
                height:number
            ){

                return ipcRenderer.invoke(
                    "galaxy:resize",
                    width,
                    height
                );

            },

            selectNode(node){

                return ipcRenderer.invoke(
                    "galaxy:select-node",
                    node
                );

            },

            start(){

                return ipcRenderer.invoke(
                    "galaxy:start"
                );

            },

            stop(){

                return ipcRenderer.invoke(
                    "galaxy:stop"
                );

            }

        },

        universe: {

            getState(){

                return ipcRenderer.invoke(
                    "universe:get-state"
                );

            },

            getUniverse(){

                return ipcRenderer.invoke(
                    "universe:get-universe"
                );

            },

            loadProject(
                root:string
            ){

                return ipcRenderer.invoke(
                    "universe:load-project",
                    root
                );

            },

            update(){

                return ipcRenderer.invoke(
                    "universe:update"
                );

            },
            refreshProject(){

                return ipcRenderer.invoke(
                    "universe:refresh-project"
                );

            },

            start(){

                return ipcRenderer.invoke(
                    "universe:start"
                );

            },

            stop(){

                return ipcRenderer.invoke(
                    "universe:stop"
                );

            }

        }

    }

);