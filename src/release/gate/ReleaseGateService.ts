import { ReleaseGateEngine } from "./ReleaseGateEngine.js";

export class ReleaseGateService {

    public constructor(
        private readonly engine: ReleaseGateEngine
    ) {}

    public async validate() {

        return await this.engine.run();

    }

}
