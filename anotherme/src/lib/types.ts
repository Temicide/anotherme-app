// Shared types for AnotherMe

export type Checkpoint = "6mo" | "1yr" | "2yr" | "3yr" | "5yr";

export const CHECKPOINTS: Checkpoint[] = ["6mo", "1yr", "2yr", "3yr", "5yr"];

export interface Habits {
  sleep_hours: number; // 0–12
  exercise_freq: number; // 0–7 (days/week)
  diet_quality: "poor" | "fair" | "good" | "excellent";
  stress_level: "low" | "moderate" | "high";
  screen_time_hours: number; // 0–16
  caffeine_intake: "none" | "low" | "moderate" | "high";
  social_activity: "very_low" | "low" | "moderate" | "high";
  water_intake: "very_low" | "low" | "adequate" | "high";
}

export interface ExtractionResult {
  habits: Habits;
  assumptions_filled: string[];
}

export type DimensionKey =
  | "energy"
  | "mood"
  | "focus"
  | "sleep_quality"
  | "physical_fitness"
  | "stress_level"
  | "immune_strength"
  | "metabolism"
  | "social_drive"
  | "longevity_score";

export const DIMENSIONS: DimensionKey[] = [
  "energy",
  "mood",
  "focus",
  "sleep_quality",
  "physical_fitness",
  "stress_level",
  "immune_strength",
  "metabolism",
  "social_drive",
  "longevity_score",
];

export interface TimelinePoint {
  checkpoint: Checkpoint;
  value: number; // 0–100
  event: string;
}

export interface DimensionResult {
  dimension: DimensionKey;
  unit: "score_0_to_100";
  timeline: TimelinePoint[];
}

export type DimensionResultOrUnavailable = DimensionResult | "unavailable";

export interface SimulationResult {
  dimensions: DimensionResultOrUnavailable[];
  aggregated: Record<Checkpoint, number>;
}

export type AnimationState =
  | "bouncy"
  | "steady"
  | "sluggish"
  | "erratic"
  | "near-still";

export type Posture =
  | "upright"
  | "neutral"
  | "slight_slouch"
  | "hunched"
  | "collapsed";

export type PixelGridData = Record<string, string>;

export type HealthStateName = "Thriving" | "Stable" | "Declining" | "Critical" | "Severe";

export interface HealthState {
  name: HealthStateName;
  colorPalette: string[];
  postureGridRef: string;
  sizeMultiplier: number;
  particleType: "warm_glow" | "none" | "glitch" | "distortion";
}

export type AppView =
  | "personal_data"
  | "biometric_review"
  | "idle"
  | "reviewing"
  | "loading"
  | "results";

// ─── Biometric data types (2039 wearable / hospital capabilities) ───────────

export type CortisolLevel = "low" | "moderate" | "elevated" | "high";
export type MetabolicType = "slow" | "moderate" | "fast";
export type EmotionalValence = "negative" | "neutral" | "positive";
export type EEGDominant = "delta" | "theta" | "alpha" | "beta" | "gamma";
export type InflammationLevel = "low" | "moderate" | "elevated" | "high";

export interface WatchData {
  heart_rate_variability: number;    // ms, 20–120
  vo2_max: number;                   // ml/kg/min, 20–70
  continuous_glucose: number;        // mg/dL, 70–140
  cortisol_level: CortisolLevel;
  sleep_rem_percent: number;         // 0–40
  sleep_deep_percent: number;        // 0–25
  sleep_light_percent: number;       // 0–60
  body_fat_percent: number;          // 5–50
  arterial_stiffness_index: number;  // 1.0–20.0 (step 0.1)
  spo2: number;                      // 90–100
  hydration_score: number;           // 0–100
  circadian_alignment: number;       // 0–100
}

export interface HelmetData {
  cognitive_load: number;            // 0–100
  emotional_valence: EmotionalValence;
  stress_index: number;              // 0–100
  focus_score: number;               // 0–100
  memory_consolidation: number;      // 0–100
  neural_plasticity_index: number;   // 0–100
  eeg_dominant: EEGDominant;
  mental_fatigue: number;            // 0–100
}

export interface DNAData {
  chronological_age: number;         // years
  biological_age: number;            // years
  metabolic_type: MetabolicType;
  genetic_risks: string[];
  microbiome_diversity: number;      // 0–100
  epigenetic_age_gap: number;        // years (+4 = biologically 4 yrs older)
  inflammation_markers: InflammationLevel;
  cellular_senescence_index: number; // 0–100
}

export interface BiometricData {
  synced_at: string;
  watch: WatchData;
  helmet: HelmetData;
  dna: DNAData;
}

export const DIMENSION_COLORS: Record<DimensionKey, string> = {
  energy: "#FACC15",
  mood: "#A855F7",
  focus: "#3B82F6",
  sleep_quality: "#6366F1",
  physical_fitness: "#22C55E",
  stress_level: "#EF4444",
  immune_strength: "#14B8A6",
  metabolism: "#F97316",
  social_drive: "#EC4899",
  longevity_score: "#EAB308",
};

export const DIMENSION_LABELS: Record<DimensionKey, string> = {
  energy: "Energy",
  mood: "Mood / Emotional State",
  focus: "Focus / Concentration",
  sleep_quality: "Sleep Quality",
  physical_fitness: "Physical Fitness",
  stress_level: "Stress Level",
  immune_strength: "Immune Strength",
  metabolism: "Metabolism",
  social_drive: "Social Drive",
  longevity_score: "Longevity Score",
};
