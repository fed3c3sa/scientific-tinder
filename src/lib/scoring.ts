function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const clamp = (n: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, Math.round(n)));

export interface ScoringInput {
  user_id: string;
  trl_level: number;
  publication_count: number;
  patent_count: number;
  techTagCount: number;
  industryTagCount: number;
  appTagCount: number;
}

export interface Scores {
  mas: number;
  tiss: number;
  ftms: number;
  lals: number;
  cps: number;
}

export function computeScores(input: ScoringInput): Scores {
  const seed = hashCode(input.user_id);
  const tiss = clamp(40 + input.patent_count * 5 + Math.min(input.publication_count, 60) * 0.5);
  const ftms = clamp(20 + input.trl_level * 9);
  const mas = clamp(45 + input.techTagCount * 7 + (seed % 15));
  const lals = clamp(40 + (input.industryTagCount + input.appTagCount) * 8 + ((seed >> 4) % 12));
  const cps = clamp(mas * 0.3 + tiss * 0.25 + ftms * 0.2 + lals * 0.25);
  return { mas, tiss, ftms, lals, cps };
}

const TITLE_MAP: Record<string, { title: string; abstract: string }> = {
  "Computational Biology": {
    title: "Genomic variant annotation pipeline for population health",
    abstract: "A scalable computational framework that maps rare genetic variants to phenotypic risk across heterogeneous African cohorts.",
  },
  "Quantum Sensing": {
    title: "Photonic chip for quantum random number generation",
    abstract: "Integrated photonic platform delivering certified quantum entropy at telecom rates for cryptographic infrastructure.",
  },
  "Protein Folding AI": {
    title: "Generative protein design for orphan disease targets",
    abstract: "AI-driven de-novo protein design pipeline producing therapeutic candidates for previously undruggable targets.",
  },
  Nanomedicine: {
    title: "Targeted nanoparticle delivery for solid tumors",
    abstract: "Lipid-nanoparticle carriers with ligand-mediated targeting demonstrating tumor accumulation in preclinical models.",
  },
  "AgriSensor Networks": {
    title: "Low-power LoRa mesh for smallholder farm telemetry",
    abstract: "Battery-free agricultural sensor mesh providing soil and microclimate analytics to optimize yield in low-infrastructure regions.",
  },
  "Carbon Capture Materials": {
    title: "Metal-organic framework for direct air carbon capture",
    abstract: "High-capacity MOF sorbent enabling DAC at sub-$100/ton energy cost, validated at bench scale.",
  },
  "Medical Imaging AI": {
    title: "Multimodal radiology copilot for early triage",
    abstract: "Vision-language model assistant for radiologists that flags critical findings across CT, MRI and X-ray studies.",
  },
  "Smart Grid Control": {
    title: "Distributed RL controller for renewable-heavy grids",
    abstract: "Reinforcement-learning controller stabilizing distribution networks under high penetration of intermittent renewables.",
  },
  "Desalination Tech": {
    title: "Solar-driven membrane distillation for arid regions",
    abstract: "Compact desalination module combining solar thermal and pressure-retarded osmosis for off-grid potable water.",
  },
  "Earthquake Prediction ML": {
    title: "Seismic precursor detection from InSAR time series",
    abstract: "Machine learning system detecting subsidence and strain anomalies as multi-day precursors to seismic events.",
  },
  "Cybersecurity Protocols": {
    title: "Post-quantum key exchange for industrial IoT",
    abstract: "Lattice-based handshake optimized for low-power industrial endpoints, validated against side-channel attacks.",
  },
  "Bioplastic Synthesis": {
    title: "Algae-derived PHA bioplastic at industrial scale",
    abstract: "Engineered microalgae strain producing polyhydroxyalkanoates at competitive cost with commodity polymers.",
  },
  "Solid-state Batteries": {
    title: "Solid-state electrolyte for next-gen Li-ion batteries",
    abstract: "Sulfide-based solid electrolyte enabling lithium-metal anodes with 4x energy density vs conventional Li-ion.",
  },
  "Fusion Energy": {
    title: "Compact stellarator for commercial fusion power",
    abstract: "Optimized stellarator geometry leveraging high-temperature superconductors to shorten the path to net-energy gain.",
  },
  "Synthetic Biology": {
    title: "Cell-free production of high-value therapeutic proteins",
    abstract: "Cell-free expression platform shortening time-to-clinic for personalized biologics.",
  },
  "Robotic Surgery": {
    title: "Sub-millimeter robotic platform for retinal microsurgery",
    abstract: "Tremor-cancelling robotic assistant enabling new classes of retinal procedures with sub-mm precision.",
  },
  "Edge Computing AI": {
    title: "On-device transformer compiler for ARM-class MCUs",
    abstract: "Model-compression toolchain bringing transformer inference to sub-1W ARM Cortex-M class hardware.",
  },
  "Brain-Computer Interface": {
    title: "Neural decoder for non-invasive BCI in motor rehabilitation",
    abstract: "Closed-loop EEG decoder for assistive motor rehabilitation, surpassing prior accuracy benchmarks by 18%.",
  },
  Photovoltaics: {
    title: "Tandem perovskite-silicon cell with 32% efficiency",
    abstract: "Roll-to-roll perovskite top cell engineered for stable >32% tandem efficiency with silicon bottom cells.",
  },
  Bioinformatics: {
    title: "Federated multi-omics analysis for rare disease cohorts",
    abstract: "Privacy-preserving federated learning across hospital cohorts to identify rare disease biomarkers.",
  },
};

export function projectFromField(field: string): { title: string; abstract: string } {
  return (
    TITLE_MAP[field] ?? {
      title: `${field} — translational research initiative`,
      abstract: `Applied research program in ${field} targeting commercial deployment with measurable impact metrics.`,
    }
  );
}

export function pillsFromResearcher(r: { patent_count: number; trl_level: number; cps: number }): string[] {
  const out: string[] = [];
  if (r.patent_count >= 3) out.push("Patent granted");
  else if (r.patent_count >= 1) out.push("Patent pending");
  if (r.cps >= 80) out.push("Strong thesis fit");
  if (r.trl_level <= 4) out.push("Pre-clinical");
  if (r.trl_level >= 7) out.push("Market-ready");
  if (r.patent_count === 0 && r.trl_level >= 5) out.push("Open innovation");
  if (out.length === 0) out.push("Early-stage");
  return out.slice(0, 3);
}

export function advisoryTipsFromScores(s: Scores): { metric: string; title: string; body: string; delta: number }[] {
  const arr = [
    { key: "MAS", val: s.mas, title: "Expand market reach", body: "Add 2 adjacent verticals to your profile to lift the Market Adoption Score and broaden investor coverage." },
    { key: "TISS", val: s.tiss, title: "Extend patent family", body: "Filing in JP and KR would meaningfully increase patent family size and TISS." },
    { key: "FTMS", val: s.ftms, title: "Close 1 regulatory step", body: "Missing thermal stability validation against IEC 62660-2 — partner with a certified lab to clear it." },
    { key: "LALS", val: s.lals, title: "Map potential adopters", body: "Identify target licensees in the cluster to lift LALS and accelerate commercial conversations." },
  ];
  return arr
    .sort((a, b) => a.val - b.val)
    .slice(0, 3)
    .map((t) => ({ metric: t.key, title: t.title, body: t.body, delta: Math.max(2, Math.round((100 - t.val) / 12)) }));
}
