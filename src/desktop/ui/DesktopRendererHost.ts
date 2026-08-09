import type { ACKIOSMainView } from "./views/ACKIOSMainView.js";

export class DesktopRendererHost {


public constructor(

    private readonly view:
        ACKIOSMainView

){}



public async render(){

    return await this.view.render();

}


}
