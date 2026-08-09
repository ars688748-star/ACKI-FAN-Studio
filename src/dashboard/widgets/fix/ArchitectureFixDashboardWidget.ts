import type { ArchitectureFixWidgetModel } from "./ArchitectureFixWidgetModel.js";
import { presentArchitectureFix } from "./ArchitectureFixPresentation.js";


export class ArchitectureFixDashboardWidget {

public readonly id =
"architecture-fix";

public readonly title =
"Architecture Fix Plan";


public constructor(
private readonly service:
{
getWidget():
Promise<ArchitectureFixWidgetModel>
}
){}


public async getData(){

const model =
    await this.service.getWidget();


return presentArchitectureFix(
    model
);

}

}





