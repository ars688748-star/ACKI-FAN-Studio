import type { ProjectIntelligenceReport } from "../ProjectIntelligenceReport.js";


export interface IntelligenceSnapshot {


    id: string;


    createdAt: string;


    projectRoot: string;


    report: ProjectIntelligenceReport;


}
