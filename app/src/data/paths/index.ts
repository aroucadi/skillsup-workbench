import type { CareerPath } from '../../types';
import { flagshipAgileToAi } from './flagshipAgileToAi';
import { agentArchitectPath } from './agentArchitectPath';
import { qaToAiRedTeaming } from './qaToAiRedTeaming';
import { path04FinOpsToTokenEconomist } from './path04FinOpsToTokenEconomist';
import { devopsToAiPlatformSre } from './devopsToAiPlatformSre';
import { pmToCognitiveSystemsArchitect } from './pmToCognitiveSystemsArchitect';
import { auditorToAiComplianceLead } from './auditorToAiComplianceLead';

export const allPaths: CareerPath[] = [
  flagshipAgileToAi,
  agentArchitectPath,
  qaToAiRedTeaming,
  path04FinOpsToTokenEconomist,
  devopsToAiPlatformSre,
  pmToCognitiveSystemsArchitect,
  auditorToAiComplianceLead,
];

export const defaultPath: CareerPath = flagshipAgileToAi;

export function getPathById(id: string): CareerPath {
  return allPaths.find(p => p.id === id) || defaultPath;
}

export {
  devopsToAiPlatformSre,
  pmToCognitiveSystemsArchitect,
  auditorToAiComplianceLead,
};
