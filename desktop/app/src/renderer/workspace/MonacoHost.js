import * as monaco from "monaco-editor";
import { EditorHost } from "./EditorHost.js";
import { LanguageResolver } from "./LanguageResolver.js";
import { EditorSession } from "./EditorSession.js";

export class MonacoHost{

    static editor = null;

    static container = null;

    static suppressChange = false;

    static async initialize(){

        console.log("MonacoHost.initialize()");

        const container =
            document.getElementById("editor");

        console.log("editor container =",container);

        if(!container){

            return;

        }

        if(this.editor && this.container === container && container.contains(this.editor.getDomNode())){

            return;

        }

        if(this.editor){

            try{

                this.editor.dispose();

            }
            catch{}

            this.editor = null;

        }

        this.container = container;
        console.log("creating monaco editor...");
        console.log("MONACO MODULE:", monaco);
        console.log("MONACO EDITOR:", monaco?.editor);
        console.log("MONACO CREATE:", monaco?.editor?.create);
        console.log("EDITOR PATH:", EditorHost.getPath());
        console.log(
            "EDITOR CONTAINER SIZE:",
            container.clientWidth,
            container.clientHeight
        );

        try{

            this.editor =
                monaco.editor.create(
                    container,
                    {

                        value: "",

                        language:
                            LanguageResolver.resolve(
                                EditorHost.getPath()
                            ),

                        automaticLayout: true,

                        theme: "vs-dark",

                        minimap:{
                            enabled:true
                        },

                        fontSize:14,

                        scrollBeyondLastLine:false

                    }
                );

            console.log(
                "MONACO CREATE: PASS"
            );

            console.log(
                "MONACO INSTANCE:",
                this.editor
            );

        }
        catch(error){

            console.error(
                "MONACO CREATE: FAIL",
                error
            );

            throw error;

        }


        this.editor.focus();

        this.editor.onDidChangeModelContent(()=>{

            if(this.suppressChange){

                return;

            }

            const content =
                this.editor.getValue();


            const path =
                EditorHost.getPath();


            EditorHost.setContent(
                content
            );


            EditorSession.setContent(
                path,
                content
            );


            EditorSession.setDirty(
                path,
                true
            );


            EditorHost.setDirty(true);

        });

    }

    static setValue(value){

        console.log("MONACO SET VALUE:", value?.length);

        if(this.editor){

            this.suppressChange = true;

            try{

                this.editor.setValue(
                    value ?? ""
                );

            }
            finally{

                this.suppressChange = false;

            }

            monaco.editor.setModelLanguage(
                this.editor.getModel(),
                LanguageResolver.resolve(
                    EditorHost.getPath()
                )
            );

            this.editor.focus();

            this.editor.layout();

        }

    }

    static getValue(){

        return this.editor
            ? this.editor.getValue()
            : "";

    }

    static clear(){

        if(this.editor){

            this.editor.setValue("");

        }

    }

}