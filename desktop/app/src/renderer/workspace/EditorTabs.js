import { EditorSession } from "./EditorSession.js";

export class EditorTabs{

    render(){

        const active =
            EditorSession.getActive();

        return `
            <div class="editor-tabs">
                ${EditorSession.getTabs().map(tab=>{

                    const isActive =
                        tab.path === active;

                    return `
                        <button
                            type="button"
                            class="editor-tab${isActive ? " active" : ""}"
                            data-path="${tab.path}"
                            draggable="false"
                            aria-selected="${isActive ? "true" : "false"}">

                            <span
                                class="editor-tab-label"
                                data-drag-handle="true">

                                ${tab.name}${tab.dirty ? " •" : ""}

                            </span>

                            <span
                                class="editor-tab-close"
                                data-close="${tab.path}"
                                title="Close">

                                ×

                            </span>

                        </button>
                    `;

                }).join("")}
            </div>
        `;

    }

}

