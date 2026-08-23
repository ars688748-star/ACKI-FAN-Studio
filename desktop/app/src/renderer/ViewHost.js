import { DashboardView } from "./views/DashboardView.js";
import { WelcomeView } from "./views/WelcomeView.js";
import { WorkspaceView } from "./views/WorkspaceView.js";
import { BrainView } from "./views/BrainView.js";
import { KnowledgeView } from "./views/KnowledgeView.js";
import { MemoryView } from "./views/MemoryView.js";
import { UniverseView } from "./views/UniverseView.js";
import { SettingsView } from "./views/SettingsView.js";

export class ViewHost {

    constructor() {

        this.views = {

            dashboard: new DashboardView(),
            welcome: new WelcomeView(),
            workspace: new WorkspaceView(),
            brain: new BrainView(),
            knowledge: new KnowledgeView(),
            memory: new MemoryView(),
            universe: new UniverseView(),
            settings: new SettingsView()

        };

        this.activeView = null;

    }

    get(name) {

        return this.views[name] ?? this.views.welcome;

    }

    async render(name) {

        return await this.get(name).render();

    }

    async mount(name) {

        const view = this.get(name);

        if (
            this.activeView &&
            this.activeView !== view &&
            typeof this.activeView.stop === "function"
        ) {

            await this.activeView.stop();

        }

        if (typeof view.mount === "function") {

            await view.mount();

        }

        this.activeView = view;

    }

}