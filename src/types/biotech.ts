export interface ProteinPreset {
  id: string;
  name: string;
  category: 'Antibody' | 'CRISPR-Cas' | 'Synthetic Enzyme' | 'Receptor Targeted';
  formula: string;
  mw: number; // Molecular weight (kDa)
  sequence: string;
  bindingAffinity: number; // nM
  stabilityScore: number; // %
  solubility: number; // %
  description: string;
  structureColor: string;
}

export interface ClinicalTrialStage {
  id: string;
  title: string;
  phase: 'Discovery' | 'Preclinical' | 'Phase I' | 'Phase II' | 'Phase III';
  indication: string;
  targetGene: string;
  progress: number; // 0 to 100
  partners: string[];
}

export interface InnovationBreakthrough {
  year: string;
  title: string;
  badge: string;
  description: string;
  impactMetric: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  stats: { label: string; value: string }[];
  tags: string[];
  gradient: string;
}

export interface MetricItem {
  id: string;
  label: string;
  numericValue: number;
  suffix: string;
  prefix?: string;
  description: string;
}
