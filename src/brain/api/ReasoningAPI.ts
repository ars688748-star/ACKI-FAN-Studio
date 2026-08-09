import { ReasoningAdapterFactory } from "../contracts/ReasoningAdapterFactory.js";

export class ReasoningAPI {

private readonly adapter =
ReasoningAdapterFactory.create();


public explain(
text:
string
){

return this.adapter.explain(
text
);

}

}
