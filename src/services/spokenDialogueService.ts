/**
 * Spoken Dialogue Synthesizer
 * Converts AI technical RAG responses into smooth, first-person,
 * natural human speech matching the exact answer rendered on screen.
 */

const PRESET_HUMAN_DIALOGUES: Record<string, string> = {
  pitch:
    "Hi, I am Parth Ahuja, a Full-Stack AI Engineer with a PGDM in Business Analytics from JagSom. I build production Agentic AI, process and product intelligence, and CRAG platforms like OpsTrail AI, MetricHawk, ProcuraX, Kivo, and ProctorShield, backed by thirty-two verified systems and ninety-three industry certifications.",
  fallback:
    "I have engineered thirty-two verified systems across Process Intelligence, Product Intelligence, Generative AI, Full-Stack applications, and Business Analytics. Feel free to explore any project or ask how its architecture works."
};

/**
 * Expands technical symbols and acronyms into natural spoken phonetics
 * while keeping exact fidelity to the AI's written response.
 */
function normalizeForSpeech(input: string): string {
  let text = input;

  // Strip markdown formatting cleanly
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`([^`]+)`/g, '$1');
  text = text.replace(/#{1,6}\s+[^\n]+/g, '');
  text = text.replace(/\*\*([^*]+)\*\*/g, '$1');
  text = text.replace(/\*([^*]+)\*/g, '$1');
  text = text.replace(/^\s*[-*•]\s+/gm, '');
  text = text.replace(/^\s*\d+\.\s+/gm, '');
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  text = text.replace(/https?:\/\/\S+/g, '');

  // Enforce natural first-person phrasing
  text = text
    .replace(/\bParth Ahuja is\b/gi, 'I am')
    .replace(/\bParth Ahuja has\b/gi, 'I have')
    .replace(/\bParth Ahuja\b/gi, 'I')
    .replace(/\bParth is\b/gi, 'I am')
    .replace(/\bParth has\b/gi, 'I have')
    .replace(/\bParth built\b/gi, 'I built')
    .replace(/\bParth engineered\b/gi, 'I engineered')
    .replace(/\bParth holds\b/gi, 'I hold')
    .replace(/\bParth developed\b/gi, 'I developed')
    .replace(/\bParth's\b/gi, 'my')
    .replace(/\bParth\b/gi, 'I')
    .replace(/\bHis\b/g, 'My')
    .replace(/\bhis\b/g, 'my')
    .replace(/\bHe has\b/g, 'I have')
    .replace(/\bhe has\b/g, 'I have')
    .replace(/\bHe is\b/g, 'I am')
    .replace(/\bhe is\b/g, 'I am')
    .replace(/\bHe\b/g, 'I')
    .replace(/\bhe\b/g, 'I');

  // Natural phonetic expansions for symbols & abbreviations
  text = text
    .replace(/→|->/g, ' to ')
    .replace(/≥|>=/g, 'at least ')
    .replace(/≤|<=/g, 'at most ')
    .replace(/R²/g, 'R squared')
    .replace(/β/g, 'beta')
    .replace(/α/g, 'alpha')
    .replace(/\bJAGSoM\b/gi, 'JagSom')
    .replace(/\bCRAG\b/g, 'Corrective Agentic Rag')
    .replace(/\bpgvector\b/gi, 'P G Vector')
    .replace(/\bRapidOCR\b/gi, 'Rapid O C R')
    .replace(/\bBM25\b/gi, 'B M twenty-five')
    .replace(/\bRRF\b/g, 'R R F')
    .replace(/\bNOBYPASSRLS\b/g, 'no bypass R L S')
    .replace(/\bM01–M17\b/gi, 'M zero one to M seventeen')
    .replace(/\bdefusedxml\b/gi, 'defused XML')
    .replace(/\bSimPy\b/gi, 'Sim Pie')
    .replace(/\bXES\b/g, 'X E S')
    .replace(/\bPLS-SEM\b/gi, 'P L S S E M')
    .replace(/\bmSPRT\b/gi, 'sequential M S P R T')
    .replace(/\bSRM\+\+/gi, 'S R M plus plus')
    .replace(/\bSRM\b/g, 'sample ratio mismatch')
    .replace(/\bCACE\b/g, 'C A C E')
    .replace(/\bCUPED\/CUPAC\b/gi, 'CUPED and CUPAC')
    .replace(/\bPL-300\b/gi, 'P L three hundred')
    .replace(/\bRLS\b/g, 'Row Level Security')
    .replace(/\bPII\b/g, 'P I I')
    .replace(/\bBOM\b/g, 'bill of materials')
    .replace(/(\d+)\s*\+/g, '$1 plus ')
    .replace(/&/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

/**
 * Transforms any AI-generated response into a clean, natural, first-person spoken summary
 * that speaks the exact content shown on screen (up to 3 substantial sentences so voice stays brisk).
 */
export function synthesizeHumanSpokenResponse(_query: string, rawAnswer: string): string {
  if (!rawAnswer || !rawAnswer.trim()) {
    return PRESET_HUMAN_DIALOGUES.fallback;
  }

  const normalized = normalizeForSpeech(rawAnswer);
  const sentences = normalized
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15 && !s.includes('|'));

  if (sentences.length === 0) {
    return PRESET_HUMAN_DIALOGUES.fallback;
  }

  let spoken = sentences.slice(0, 3).join(' ');
  if (spoken.length > 620) {
    spoken = sentences.slice(0, 2).join(' ');
  }

  return spoken;
}
