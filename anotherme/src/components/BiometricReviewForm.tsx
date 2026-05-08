"use client";

import React, { useState } from "react";
import {
  type BiometricData,
  type WatchData,
  type HelmetData,
  type DNAData,
  type CortisolLevel,
  type MetabolicType,
  type EmotionalValence,
  type EEGDominant,
  type InflammationLevel,
} from "@/lib/types";

interface Props {
  data: BiometricData;
  onSubmit: (data: BiometricData) => void;
  onBack: () => void;
}

const GENETIC_RISK_OPTIONS = [
  "cardiovascular",
  "metabolic_syndrome",
  "neurological",
  "autoimmune",
  "cancer_susceptibility",
  "bone_density",
];

export default function BiometricReviewForm({ data, onSubmit, onBack }: Props) {
  const [watch, setWatch]   = useState<WatchData>(data.watch);
  const [helmet, setHelmet] = useState<HelmetData>(data.helmet);
  const [dna, setDna]       = useState<DNAData>(data.dna);

  const updateWatch  = <K extends keyof WatchData>(k: K, v: WatchData[K])   => setWatch(p  => ({ ...p, [k]: v }));
  const updateHelmet = <K extends keyof HelmetData>(k: K, v: HelmetData[K]) => setHelmet(p => ({ ...p, [k]: v }));
  const updateDna    = <K extends keyof DNAData>(k: K, v: DNAData[K])       => setDna(p    => ({ ...p, [k]: v }));

  const toggleRisk = (risk: string) => {
    setDna(p => ({
      ...p,
      genetic_risks: p.genetic_risks.includes(risk)
        ? p.genetic_risks.filter(r => r !== risk)
        : [...p.genetic_risks, risk],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...data, watch, helmet, dna, synced_at: new Date().toISOString() });
  };

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      <div>
        <h2 className="text-lg font-semibold text-[#e5e5e5]">
          Configure your 2039 health mockup
        </h2>
        <p className="text-xs text-[#737373] mt-0.5">
          Adjust the projected biometric data before running your analysis.
        </p>
      </div>

      {/* ── WATCH ─────────────────────────────────── */}
      <Section label="Smart Watch" accent="#f59e0b">
        <NumSlider label="Heart Rate Variability (ms)"      value={watch.heart_rate_variability} min={20}  max={120} step={1}   onChange={v => updateWatch("heart_rate_variability", v)} />
        <NumSlider label="VO₂ Max (ml/kg/min)"              value={watch.vo2_max}                min={20}  max={70}  step={1}   onChange={v => updateWatch("vo2_max", v)} />
        <NumSlider label="Continuous Glucose (mg/dL)"       value={watch.continuous_glucose}     min={70}  max={140} step={1}   onChange={v => updateWatch("continuous_glucose", v)} />
        <NumSlider label="SpO₂ (%)"                         value={watch.spo2}                   min={90}  max={100} step={1}   onChange={v => updateWatch("spo2", v)} />
        <NumSlider label="Body Fat (%)"                     value={watch.body_fat_percent}        min={5}   max={50}  step={1}   onChange={v => updateWatch("body_fat_percent", v)} />
        <NumSlider label="Arterial Stiffness Index"         value={watch.arterial_stiffness_index} min={1} max={20}  step={0.1} onChange={v => updateWatch("arterial_stiffness_index", v)} fmt={v => v.toFixed(1)} />
        <NumSlider label="Sleep — REM (%)"                  value={watch.sleep_rem_percent}      min={0}   max={40}  step={1}   onChange={v => updateWatch("sleep_rem_percent", v)} />
        <NumSlider label="Sleep — Deep (%)"                 value={watch.sleep_deep_percent}     min={0}   max={25}  step={1}   onChange={v => updateWatch("sleep_deep_percent", v)} />
        <NumSlider label="Sleep — Light (%)"                value={watch.sleep_light_percent}    min={0}   max={60}  step={1}   onChange={v => updateWatch("sleep_light_percent", v)} />
        <NumSlider label="Hydration Score"                  value={watch.hydration_score}        min={0}   max={100} step={1}   onChange={v => updateWatch("hydration_score", v)} />
        <NumSlider label="Circadian Alignment"              value={watch.circadian_alignment}    min={0}   max={100} step={1}   onChange={v => updateWatch("circadian_alignment", v)} />
        <EnumField label="Cortisol Level" value={watch.cortisol_level}
          options={["low","moderate","elevated","high"] as CortisolLevel[]}
          onChange={v => updateWatch("cortisol_level", v)} />
      </Section>

      {/* ── HELMET ────────────────────────────────── */}
      <Section label="Neural Helmet" accent="#06b6d4">
        <NumSlider label="Cognitive Load"         value={helmet.cognitive_load}          min={0} max={100} step={1} onChange={v => updateHelmet("cognitive_load", v)} />
        <NumSlider label="Stress Index"           value={helmet.stress_index}            min={0} max={100} step={1} onChange={v => updateHelmet("stress_index", v)} />
        <NumSlider label="Focus Score"            value={helmet.focus_score}             min={0} max={100} step={1} onChange={v => updateHelmet("focus_score", v)} />
        <NumSlider label="Memory Consolidation"   value={helmet.memory_consolidation}    min={0} max={100} step={1} onChange={v => updateHelmet("memory_consolidation", v)} />
        <NumSlider label="Neural Plasticity Index" value={helmet.neural_plasticity_index} min={0} max={100} step={1} onChange={v => updateHelmet("neural_plasticity_index", v)} />
        <NumSlider label="Mental Fatigue"         value={helmet.mental_fatigue}          min={0} max={100} step={1} onChange={v => updateHelmet("mental_fatigue", v)} />
        <EnumField label="Emotional Valence" value={helmet.emotional_valence}
          options={["negative","neutral","positive"] as EmotionalValence[]}
          onChange={v => updateHelmet("emotional_valence", v)} />
        <EnumField label="EEG Dominant Wave" value={helmet.eeg_dominant}
          options={["delta","theta","alpha","beta","gamma"] as EEGDominant[]}
          onChange={v => updateHelmet("eeg_dominant", v)} />
      </Section>

      {/* ── DNA ───────────────────────────────────── */}
      <Section label="DNA & Hospital Data" accent="#22c55e">
        <NumSlider label="Chronological Age (yrs)" value={dna.chronological_age}           min={18} max={100} step={1} onChange={v => updateDna("chronological_age", v)} />
        <NumSlider label="Biological Age (yrs)"    value={dna.biological_age}               min={18} max={100} step={1} onChange={v => updateDna("biological_age", v)} />
        <NumSlider label="Microbiome Diversity"    value={dna.microbiome_diversity}         min={0}  max={100} step={1} onChange={v => updateDna("microbiome_diversity", v)} />
        <NumSlider label="Epigenetic Age Gap (yrs)" value={dna.epigenetic_age_gap}         min={-20} max={20} step={1} onChange={v => updateDna("epigenetic_age_gap", v)} fmt={v => (v >= 0 ? `+${v}` : `${v}`)} />
        <NumSlider label="Cellular Senescence Index" value={dna.cellular_senescence_index} min={0}  max={100} step={1} onChange={v => updateDna("cellular_senescence_index", v)} />
        <EnumField label="Metabolic Type" value={dna.metabolic_type}
          options={["slow","moderate","fast"] as MetabolicType[]}
          onChange={v => updateDna("metabolic_type", v)} />
        <EnumField label="Inflammation Markers" value={dna.inflammation_markers}
          options={["low","moderate","elevated","high"] as InflammationLevel[]}
          onChange={v => updateDna("inflammation_markers", v)} />

        {/* Genetic risks */}
        <div className="rounded border border-[#1a1a1a] bg-[#111111] p-3">
          <p className="mb-2 text-sm font-medium text-[#e5e5e5]">Genetic Risk Factors</p>
          <div className="grid grid-cols-2 gap-2">
            {GENETIC_RISK_OPTIONS.map(risk => (
              <label key={risk} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={dna.genetic_risks.includes(risk)}
                  onChange={() => toggleRisk(risk)}
                  className="accent-[#22c55e]"
                />
                <span className="text-xs text-[#a3a3a3] group-hover:text-[#e5e5e5] transition-colors">
                  {risk.replace(/_/g, " ")}
                </span>
              </label>
            ))}
          </div>
        </div>
      </Section>

      {/* Actions */}
      <div className="flex gap-3 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="rounded border border-[#1a1a1a] bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#737373] transition-colors hover:border-[#737373] hover:text-[#e5e5e5]"
        >
          ← Back
        </button>
        <button
          type="submit"
          className="flex-1 rounded bg-[#e5e5e5] py-2.5 text-sm font-semibold text-[#0a0a0a] transition-colors hover:bg-white"
        >
          Run Analysis
        </button>
      </div>
    </form>
  );
}

// ── Shared field components ───────────────────────────────────────────────────

function Section({
  label,
  accent,
  children,
}: {
  label: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="h-px flex-1" style={{ background: accent + "33" }} />
        <span
          className="font-mono text-[10px] tracking-[0.25em] uppercase"
          style={{ color: accent }}
        >
          {label}
        </span>
        <div className="h-px flex-1" style={{ background: accent + "33" }} />
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function NumSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  fmt,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  fmt?: (v: number) => string;
}) {
  return (
    <div className="rounded border border-[#1a1a1a] bg-[#111111] p-3">
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-xs font-medium text-[#e5e5e5]">{label}</label>
        <span className="text-xs text-[#737373] min-w-[3rem] text-right">
          {fmt ? fmt(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-[#e5e5e5]"
      />
    </div>
  );
}

function EnumField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: T[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="rounded border border-[#1a1a1a] bg-[#111111] p-3">
      <label className="mb-1.5 block text-xs font-medium text-[#e5e5e5]">{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value as T)}
        className="w-full rounded border border-[#1a1a1a] bg-[#0a0a0a] px-2 py-1.5 text-sm text-[#e5e5e5] outline-none focus:border-[#737373]"
      >
        {options.map(opt => (
          <option key={opt} value={opt}>
            {opt.replace(/_/g, " ")}
          </option>
        ))}
      </select>
    </div>
  );
}
