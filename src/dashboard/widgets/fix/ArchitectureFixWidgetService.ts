import type { ArchitectureFixWidgetModel } from "./ArchitectureFixWidgetModel.js";
import type { ArchitectureGraphProvider } from "../../../architecture/ArchitectureGraphProvider.js";
import { ArchitectureFixService } from "../../../intelligence/fix/ArchitectureFixService.js";

export class ArchitectureFixWidgetService {

private readonly fixService =
new ArchitectureFixService();


public constructor(
private readonly architecture:
ArchitectureGraphProvider
){}


public async getWidget():
Promise<ArchitectureFixWidgetModel> {


const context =
await this.architecture.getContext(".");


const fixes =
this.fixService.create(
context.violations ?? []
);


return {

title:
"Architecture Fix Plan",

status:
fixes.length === 0
? "OK"
: "WARNING",

total:
fixes.length,

fixes

};

}

}


