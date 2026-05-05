// All images are pulled from public placeholder services keyed deterministically
// off the user's UUID or the project's field. No image data is stored in the DB.

const FIELD_TO_PIC_SEED: Record<string, string> = {
  "Computational Biology": "biolab",
  "Quantum Sensing": "photonics",
  "Protein Folding AI": "molecule",
  Nanomedicine: "nanotech",
  "AgriSensor Networks": "fieldsensors",
  "Carbon Capture Materials": "carboncapture",
  "Medical Imaging AI": "radiology",
  "Smart Grid Control": "powergrid",
  "Desalination Tech": "ocean",
  "Earthquake Prediction ML": "seismograph",
  "Cybersecurity Protocols": "cyberlab",
  "Bioplastic Synthesis": "biopolymer",
  "Solid-state Batteries": "battery",
  "Fusion Energy": "fusion",
  "Synthetic Biology": "synbio",
  "Robotic Surgery": "robotics",
  "Edge Computing AI": "edge",
  "Brain-Computer Interface": "neural",
  Photovoltaics: "solarcell",
  Bioinformatics: "genome",
};

export function avatarUrl(userId: string, size = 200): string {
  return `https://i.pravatar.cc/${size}?u=${encodeURIComponent(userId)}`;
}

export function heroUrl(field: string, userId: string, w = 1200, h = 400): string {
  const seed = `${FIELD_TO_PIC_SEED[field] ?? "research"}-${userId.slice(0, 6)}`;
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}

export function logoUrl(name: string): string {
  const initials = name
    .replace(/[^A-Za-z\s]/g, "")
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials || name.slice(0, 2))}&background=111111&color=f6f1e8&bold=true&size=128&format=svg`;
}

export const FIELD_GRADIENT: Record<string, string> = {
  "Computational Biology": "from-emerald-500/20 via-teal-500/10 to-transparent",
  "Quantum Sensing": "from-violet-500/20 via-indigo-500/10 to-transparent",
  "Protein Folding AI": "from-fuchsia-500/20 via-pink-500/10 to-transparent",
  Nanomedicine: "from-rose-500/20 via-orange-500/10 to-transparent",
  "AgriSensor Networks": "from-lime-500/25 via-green-500/10 to-transparent",
  "Carbon Capture Materials": "from-emerald-500/25 via-cyan-500/10 to-transparent",
  "Medical Imaging AI": "from-sky-500/25 via-blue-500/10 to-transparent",
  "Smart Grid Control": "from-yellow-500/20 via-amber-500/10 to-transparent",
  "Desalination Tech": "from-sky-500/25 via-cyan-500/10 to-transparent",
  "Earthquake Prediction ML": "from-stone-500/20 via-orange-500/10 to-transparent",
  "Cybersecurity Protocols": "from-indigo-500/25 via-violet-500/10 to-transparent",
  "Bioplastic Synthesis": "from-green-500/20 via-emerald-500/10 to-transparent",
  "Solid-state Batteries": "from-blue-500/25 via-indigo-500/10 to-transparent",
  "Fusion Energy": "from-orange-500/25 via-red-500/10 to-transparent",
  "Synthetic Biology": "from-pink-500/20 via-fuchsia-500/10 to-transparent",
  "Robotic Surgery": "from-cyan-500/20 via-blue-500/10 to-transparent",
  "Edge Computing AI": "from-violet-500/20 via-indigo-500/10 to-transparent",
  "Brain-Computer Interface": "from-purple-500/25 via-violet-500/10 to-transparent",
  Photovoltaics: "from-amber-500/25 via-yellow-500/10 to-transparent",
  Bioinformatics: "from-teal-500/20 via-emerald-500/10 to-transparent",
};

export function fieldGradient(field: string): string {
  return FIELD_GRADIENT[field] ?? "from-stone-400/20 via-neutral-300/10 to-transparent";
}
