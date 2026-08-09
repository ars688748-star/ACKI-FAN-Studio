import { ACKIOSKernel } from "../kernel/ACKIOSKernel.js";
import { ACKIOSKernelBuilder } from "../kernel/ACKIOSKernelBuilder.js";
import { ACKIOSRuntime } from "./ACKIOSRuntime.js";

import { DesktopRuntimeHost } from "../desktop/DesktopRuntimeHost.js";


export class ACKIOSApplication {


public readonly kernel: ACKIOSKernel =
    new ACKIOSKernelBuilder().build();


public readonly desktop: DesktopRuntimeHost =
    new DesktopRuntimeHost(
        this.kernel.getRuntime()
    );


public get runtime(): ACKIOSRuntime {

    return this.kernel.getRuntime();

}


public initialize() {

    return this.desktop.initialize();

}


public start() {

    return this.desktop.start();

}


public stop() {

    return this.desktop.stop();

}


public dispose() {

    return this.kernel.dispose();

}


}
