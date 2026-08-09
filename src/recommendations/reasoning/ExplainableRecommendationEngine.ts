import { ReasoningAPI } from "../../brain/api/ReasoningAPI.js";
import { ExplainableRecommendation } from "./ExplainableRecommendation.js";

export class ExplainableRecommendationEngine {

private readonly reasoning =
new ReasoningAPI();


public recommend(
text:
string
):
ExplainableRecommendation {

return {

recommendation:
text,

reasoning:
this.reasoning.explain(text)

};

}

}
