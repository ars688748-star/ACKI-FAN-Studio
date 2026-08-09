import { bootstrap } from "../runtime/bootstrap.js";
import { StartupReport } from "./StartupReport.js";
import type { DashboardController } from "../dashboard/api/DashboardController.js";


async function main() {

    const app = await bootstrap();

    StartupReport.print(app);

const dashboard =
    app.runtime.getService<DashboardController>(
        "dashboardController"
    );

console.log(
    "\n=== ACKIOS Dashboard ==="
);

const dashboardState = await dashboard.getDashboard();

const releaseControl = dashboardState.widgets.find(
(widget: { id: string }) => widget.id === "release-control"
);

console.log("RELEASE CONTROL:", releaseControl);

console.log(
    "Widgets:",
    dashboardState.widgets.length
);

console.log(
    "Dashboard: READY"
);

    console.log(
        "ACKIOS Application started"
    );

}


main().catch(

    error => {

        console.error(
            error
        );

        process.exit(1);

    }

);










