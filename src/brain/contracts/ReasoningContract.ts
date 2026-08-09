import type { ReasoningResult } from "../models/ReasoningResult.js";

export interface ReasoningContract {

explain(
conclusion:
string
):
ReasoningResult;

}
