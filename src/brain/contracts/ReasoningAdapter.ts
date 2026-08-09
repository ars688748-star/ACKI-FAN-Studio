import type { ReasoningContract } from "./ReasoningContract.js";
import { ReasoningEngine } from "../reasoning/ReasoningEngine.js";

export class ReasoningAdapter implements ReasoningContract {

public constructor(
private readonly engine:
ReasoningEngine
){}


public explain(
conclusion:
string
){

return this.engine.explain(
conclusion
);

}

}
