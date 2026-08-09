import { ReasoningAdapter } from "./ReasoningAdapter.js";
import { ReasoningEngine } from "../reasoning/ReasoningEngine.js";

export class ReasoningAdapterFactory {

public static create():
ReasoningAdapter {

return new ReasoningAdapter(
    new ReasoningEngine()
);

}

}
