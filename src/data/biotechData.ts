import { ProteinPreset, ClinicalTrialStage, InnovationBreakthrough, CapabilityItem, MetricItem } from '../types/biotech';

export const PROTEIN_PRESETS: ProteinPreset[] = [
  {
    id: 'aeth-901',
    name: 'AETH-901 Neo-Antibody',
    category: 'Antibody',
    formula: 'C6420H9980N1712O2014S46',
    mw: 148.5,
    sequence: 'EVQLVESGGGLVQPGGSLRLSCAASGFTFSSYAMSWVRQAPGKGLEWVAVISYDGSNKYYADSVKGRFTISRDNSKNTLYLQMNSLRAEDTAVYYCAK',
    bindingAffinity: 0.42, // Sub-nanomolar
    stabilityScore: 98.4,
    solubility: 96.2,
    description: 'Generative bi-specific monoclonal antibody designed using deep transformer models to selectively neutralize mutated oncogenic surface receptors with picomolar affinity.',
    structureColor: '#06b6d4',
  },
  {
    id: 'crispr-x3',
    name: 'AetherCas-v3 Engine',
    category: 'CRISPR-Cas',
    formula: 'C7890H12340N2120O2480S58',
    mw: 158.2,
    sequence: 'MDKKYSIGLDIGTNSVGWAVITDEYKVPSKKFKVLGNTDRHSIKKNLIGALLFDSGETAEATRLKRTARRRYTRRKNRICYLQEIFSNEMAKVDDSFFH',
    bindingAffinity: 0.15,
    stabilityScore: 99.1,
    solubility: 94.8,
    description: 'Next-generation hyper-compact nuclease with zero off-target cleavage, capable of single-base pair edit resolution inside non-dividing neuronal tissues.',
    structureColor: '#10b981',
  },
  {
    id: 'syn-enz-4',
    name: 'Polymerase-Alpha Synthetase',
    category: 'Synthetic Enzyme',
    formula: 'C5120H8010N1390O1610S32',
    mw: 114.7,
    sequence: 'MATLTAESLAAQLKKLGAEVVVVDSFEEAAKARGVEVIVVDTAGRLRDVVEAAEKAGARVVVVKSEMDVVELAKSKGVEVVVAGPGTDEEEARKAAE',
    bindingAffinity: 1.25,
    stabilityScore: 96.8,
    solubility: 98.1,
    description: 'De novo computational enzyme engineered for ultra-fast enzymatic DNA synthesis without chemical toxic reagents, reducing synthesis cycle times by 80%.',
    structureColor: '#a855f7',
  },
  {
    id: 'rec-target-12',
    name: 'Blood-Brain Barrier Shuttle',
    category: 'Receptor Targeted',
    formula: 'C3400H5320N920O1080S24',
    mw: 76.4,
    sequence: 'GFNMVKDPCVIAGYAGRFRCPTGFCVCRCGPAGGFNMVKDPCVIAGYAGRFRCPTGFCVCRCGPA',
    bindingAffinity: 0.88,
    stabilityScore: 97.2,
    solubility: 99.5,
    description: 'Targeted peptide nanocarrier engineered to cross the human blood-brain barrier via receptor-mediated transcytosis with 12x higher payload delivery rate.',
    structureColor: '#f59e0b',
  }
];

export const CLINICAL_PIPELINE: ClinicalTrialStage[] = [
  {
    id: 'pip-1',
    title: 'ATH-204 Oncology Target',
    phase: 'Phase II',
    indication: 'Refractory Solid Tumors',
    targetGene: 'KRAS-G12D',
    progress: 75,
    partners: ['Genomics Global', 'OncoTech Bio'],
  },
  {
    id: 'pip-2',
    title: 'ATH-309 Neuro-Protect',
    phase: 'Phase I',
    indication: 'ALS & Neurodegeneration',
    targetGene: 'SOD1 / C9orf72',
    progress: 40,
    partners: ['BrainHealth Institute'],
  },
  {
    id: 'pip-3',
    title: 'ATH-512 Rare Gene Edit',
    phase: 'Preclinical',
    indication: 'Duchenne Muscular Dystrophy',
    targetGene: 'DMD Exon 51',
    progress: 25,
    partners: ['Muscular Research Network'],
  },
  {
    id: 'pip-4',
    title: 'ATH-108 Metabolic Repair',
    phase: 'Discovery',
    indication: 'NASH & Liver Fibrosis',
    targetGene: 'PNPLA3',
    progress: 15,
    partners: ['Aetheris In-House'],
  }
];

export const INNOVATION_MILESTONES: InnovationBreakthrough[] = [
  {
    year: '2023',
    title: 'De Novo Protein Folding Architecture',
    badge: 'AI Model v1.0',
    description: 'Trained a 45-billion parameter generative biology Transformer on 300M protein structures to predict binding affinity in seconds.',
    impactMetric: '100x Faster Design',
  },
  {
    year: '2024',
    title: 'Zero Off-Target Gene Editing',
    badge: 'CRISPR-X Synthesis',
    description: 'Engineered a synthetic Cas-protein payload demonstrating 99.98% target site specificity in mammalian organoid models.',
    impactMetric: '99.98% Precision',
  },
  {
    year: '2025',
    title: 'Automated High-Throughput Bio-Foundry',
    badge: 'Robotic Synthesis',
    description: 'Synthesized 50,000 candidate micro-proteins per day using microfluidic robotic arrays linked to automated assay feedback loops.',
    impactMetric: '50k Proteins/Day',
  },
  {
    year: '2026',
    title: 'First AI-Generated Drug to Phase II',
    badge: 'Clinical Milestone',
    description: 'ATH-204 progressed into human clinical trial phase in under 11 months from initial target selection.',
    impactMetric: '11 Month Timeline',
  }
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'cap-1',
    title: 'Generative Protein Engineering',
    shortDesc: 'De novo synthesis of custom structural antibodies and enzymes using neural diffusion models.',
    fullDesc: 'Our proprietary generative protein model designs novel amino acid configurations optimized for solubility, thermal stability, and ultra-high binding affinity, completely bypassing traditional animal immunization cycles.',
    iconName: 'Dna',
    stats: [
      { label: 'Screening Rate', value: '10M / sec' },
      { label: 'Synthesis Accuracy', value: '99.6%' },
    ],
    tags: ['De Novo Design', 'Neural Diffusion', 'Antibody Engineering'],
    gradient: 'from-cyan-500/20 to-emerald-500/20',
  },
  {
    id: 'cap-2',
    title: 'Targeted Gene & Cell Therapy',
    shortDesc: 'Precision CRISPR genome editing payloads with custom lipid nanoparticle tissue targeting.',
    fullDesc: 'Combining hyper-precise base editing enzymes with organ-specific lipid nanoparticle encapsulation to deliver permanent genetic corrections directly to hard-to-reach organ systems.',
    iconName: 'Zap',
    stats: [
      { label: 'Off-Target Rate', value: '< 0.02%' },
      { label: 'Cellular Uptake', value: '94.1%' },
    ],
    tags: ['CRISPR Base Editing', 'LNP Delivery', 'Gene Repair'],
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 'cap-3',
    title: 'High-Throughput Bio-Computing',
    shortDesc: 'Quantum-inspired molecular dynamics physics engines running at exascale throughput.',
    fullDesc: 'Simulating full explicit-solvent protein dynamics and solvation shell thermodynamics at atomic resolution, allowing our scientists to accurately model drug target stability prior to wet-lab synthesis.',
    iconName: 'Cpu',
    stats: [
      { label: 'Simulated Timesteps', value: '500 µs/day' },
      { label: 'Compute Nodes', value: '4,096 GPUs' },
    ],
    tags: ['Molecular Dynamics', 'Atomic Physics', 'GPU Acceleration'],
    gradient: 'from-purple-500/20 to-indigo-500/20',
  },
  {
    id: 'cap-4',
    title: 'Robotic Wet-Lab Automation',
    shortDesc: 'Closed-loop microfluidic synthesis arrays connected directly to machine learning pipelines.',
    fullDesc: 'Our automated bio-foundry executes millions of enzymatic assays daily. Experimental results feed back into our AI models within minutes, iteratively perfecting target candidate molecules.',
    iconName: 'Bot',
    stats: [
      { label: 'Daily Assays', value: '250,000+' },
      { label: 'Cycle Time', value: '< 4 Hours' },
    ],
    tags: ['Microfluidics', 'Active Learning', 'Closed Loop'],
    gradient: 'from-indigo-500/20 to-cyan-500/20',
  }
];

export const METRICS: MetricItem[] = [
  {
    id: 'met-1',
    label: 'Candidate Molecules Screened',
    numericValue: 120,
    suffix: 'M+',
    description: 'In silico evaluations completed across 4 major therapeutic areas.',
  },
  {
    id: 'met-2',
    label: 'Clinical Trial Acceleration',
    numericValue: 4.2,
    prefix: '',
    suffix: 'x',
    description: 'Reduction in target-to-IND timeline compared to conventional pharma.',
  },
  {
    id: 'met-3',
    label: 'Target Binding Precision',
    numericValue: 99.4,
    suffix: '%',
    description: 'Experimental validation accuracy confirmed across wet-lab binding assays.',
  },
  {
    id: 'met-4',
    label: 'Global Patents Granted',
    numericValue: 48,
    suffix: '',
    description: 'Patented AI biology algorithms, synthetic enzymes, and vector delivery caps.',
  }
];
