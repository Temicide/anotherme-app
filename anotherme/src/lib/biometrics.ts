import { type BiometricData, type Habits } from "./types";

export function getDefaultBiometrics(): BiometricData {
  return {
    synced_at: new Date().toISOString(),
    watch: {
      heart_rate_variability: 42,
      vo2_max: 38,
      continuous_glucose: 98,
      cortisol_level: "moderate",
      sleep_rem_percent: 18,
      sleep_deep_percent: 12,
      sleep_light_percent: 45,
      body_fat_percent: 24,
      arterial_stiffness_index: 8.2,
      spo2: 97,
      hydration_score: 62,
      circadian_alignment: 55,
    },
    helmet: {
      cognitive_load: 68,
      emotional_valence: "neutral",
      stress_index: 55,
      focus_score: 52,
      memory_consolidation: 61,
      neural_plasticity_index: 58,
      eeg_dominant: "beta",
      mental_fatigue: 60,
    },
    dna: {
      chronological_age: 30,
      biological_age: 34,
      metabolic_type: "moderate",
      genetic_risks: ["cardiovascular", "metabolic_syndrome"],
      microbiome_diversity: 48,
      epigenetic_age_gap: 4,
      inflammation_markers: "moderate",
      cellular_senescence_index: 32,
    },
  };
}

export function biometricsToHabits(data: BiometricData): Habits {
  const totalSleep =
    data.watch.sleep_rem_percent +
    data.watch.sleep_deep_percent +
    data.watch.sleep_light_percent;
  const sleep_hours = Math.round(Math.min(12, (totalSleep / 100) * 9) * 10) / 10;

  const exercise_freq =
    data.watch.vo2_max >= 55 ? 6 :
    data.watch.vo2_max >= 45 ? 5 :
    data.watch.vo2_max >= 38 ? 3 :
    data.watch.vo2_max >= 30 ? 2 : 1;

  const diet_quality: Habits["diet_quality"] =
    data.watch.continuous_glucose <= 85 && data.dna.inflammation_markers === "low"
      ? "excellent"
      : data.watch.continuous_glucose <= 100 &&
        data.dna.inflammation_markers !== "elevated" &&
        data.dna.inflammation_markers !== "high"
      ? "good"
      : data.watch.continuous_glucose <= 115
      ? "fair"
      : "poor";

  const stress_level: Habits["stress_level"] =
    data.watch.cortisol_level === "high" || data.helmet.stress_index >= 75
      ? "high"
      : data.watch.cortisol_level === "low" && data.helmet.stress_index < 40
      ? "low"
      : "moderate";

  const screen_time_hours =
    data.helmet.mental_fatigue >= 80 ? 12 :
    data.helmet.mental_fatigue >= 65 ? 9 :
    data.helmet.mental_fatigue >= 45 ? 7 : 5;

  const caffeine_intake: Habits["caffeine_intake"] =
    data.watch.cortisol_level === "high" ? "high" :
    data.watch.cortisol_level === "elevated" ? "moderate" :
    data.watch.cortisol_level === "moderate" ? "low" : "none";

  const social_activity: Habits["social_activity"] =
    data.helmet.emotional_valence === "negative"
      ? "very_low"
      : data.helmet.neural_plasticity_index >= 75 &&
        data.helmet.emotional_valence === "positive"
      ? "high"
      : data.helmet.neural_plasticity_index >= 55
      ? "moderate"
      : "low";

  const water_intake: Habits["water_intake"] =
    data.watch.hydration_score >= 80 ? "high" :
    data.watch.hydration_score >= 60 ? "adequate" :
    data.watch.hydration_score >= 40 ? "low" : "very_low";

  return {
    sleep_hours,
    exercise_freq,
    diet_quality,
    stress_level,
    screen_time_hours,
    caffeine_intake,
    social_activity,
    water_intake,
  };
}
