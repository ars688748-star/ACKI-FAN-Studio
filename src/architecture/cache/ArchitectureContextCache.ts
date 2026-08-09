import type { ArchitectureContext } from "../model/ArchitectureContext.js";

export class ArchitectureContextCache {

private readonly cache =
    new Map<string, ArchitectureContext>();


public get(
    root:string
):
    ArchitectureContext | undefined {

    return this.cache.get(root);

}



public set(
    root:string,
    context:ArchitectureContext
):
    void {

    this.cache.set(
        root,
        context
    );

}



public clear():
void {

    this.cache.clear();

}

}
