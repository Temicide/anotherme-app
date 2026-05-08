"use client";

import { useState } from "react";
import { type BiometricData } from "@/lib/types";
import { getDefaultBiometrics } from "@/lib/biometrics";

// 16-col × 21-row pixel figure
// H=helmet  V=visor   F=face    N=neck
// B=body    S=shoulder A=arm    W=watch
// L=left-leg R=right-leg .=empty
const FIGURE = [
  "....HHHHHHH.....",
  "...HHHHHHHHH....",
  "...HVVVVVVHH....",
  "...HFFFFFFFH....",
  "....FFFFFFFH....",
  ".....NNNN.......",
  "...SSSBBBBSSS...",
  "..AASBBBBBBSAA..",
  "..AABBBBBBBBAA..",
  ".WWABBBBBBBBA...",
  "..AABBBBBBBBAA..",
  "...SSBBBBBBSS...",
  "....BBBBBBBB....",
  "....BBBBBBBB....",
  "....LLLL.RRRR...",
  "....LLLL.RRRR...",
  "....LLLL.RRRR...",
  "....LLLL.RRRR...",
  "....LLL..RRR....",
  "...LLL....RRR...",
  "...LL......RR...",
];

const CELL_COLOR: Record<string, string> = {
  H: "#0ea5e9",
  V: "#67e8f9",
  F: "#94a3b8",
  N: "#64748b",
  B: "#06b6d4",
  S: "#0891b2",
  A: "#0e7490",
  W: "#f59e0b",
  L: "#0891b2",
  R: "#0891b2",
};

type SyncPhase = "idle" | "watch" | "helmet" | "dna" | "done";

interface Props {
  onSyncComplete: (data: BiometricData) => void;
}

export default function PersonalDataSync({ onSyncComplete }: Props) {
  const [phase, setPhase] = useState<SyncPhase>("idle");
  const [flash, setFlash] = useState(false);

  const handleSync = () => {
    if (phase !== "idle") return;
    setFlash(true);
    setTimeout(() => setFlash(false), 180);
    setPhase("watch");
    setTimeout(() => setPhase("helmet"), 1300);
    setTimeout(() => setPhase("dna"), 2600);
    setTimeout(() => {
      setPhase("done");
      setTimeout(() => onSyncComplete(getDefaultBiometrics()), 700);
    }, 3900);
  };

  const isSyncing = phase !== "idle" && phase !== "done";
  const watchDone  = ["helmet", "dna", "done"].includes(phase);
  const helmetDone = ["dna", "done"].includes(phase);
  const dnaDone    = phase === "done";

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center gap-7 overflow-hidden px-4"
      style={{ background: "#050505" }}
    >
      {/* Background grid */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,0.06) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(6,182,212,0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-7">
        {/* Title */}
        <div className="text-center">
          <h1 className="font-mono text-[11px] tracking-[0.35em] text-cyan-600 uppercase">
            Biometric Sync Interface
          </h1>
          <p className="mt-1 font-mono text-[9px] tracking-[0.25em] text-cyan-900 uppercase">
            2039 — Neural-Enhanced Health Monitoring
          </p>
        </div>

        {/* Figure + scanner ring */}
        <div
          className="relative cursor-pointer select-none"
          onClick={handleSync}
          title={phase === "idle" ? "Click to synchronize" : undefined}
        >
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 m-auto pointer-events-none rounded-full"
            style={{
              width: 250,
              height: 310,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              border: "1px solid rgba(6,182,212,0.18)",
              boxShadow: isSyncing
                ? "0 0 48px 6px rgba(6,182,212,0.18), inset 0 0 32px 4px rgba(6,182,212,0.06)"
                : "0 0 18px 2px rgba(6,182,212,0.07)",
              transition: "box-shadow 0.6s ease",
            }}
          />

          {/* Rotating scanner sweep (only while syncing) */}
          {isSyncing && (
            <div
              className="absolute pointer-events-none rounded-full overflow-hidden"
              style={{
                width: 250,
                height: 310,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background:
                    "conic-gradient(from 0deg, transparent 75%, rgba(6,182,212,0.35) 100%)",
                  animation: "scanner-spin 1.4s linear infinite",
                }}
              />
            </div>
          )}

          {/* Pixel figure */}
          <div
            style={{
              animation: "hologram-spin 14s linear infinite",
              filter: flash
                ? "brightness(4)"
                : isSyncing
                ? "brightness(1.35) drop-shadow(0 0 6px rgba(6,182,212,0.5))"
                : "brightness(1) drop-shadow(0 0 3px rgba(6,182,212,0.2))",
              transition: "filter 0.18s",
            }}
          >
            {FIGURE.map((row, ri) => (
              <div key={ri} className="flex">
                {row.split("").map((cell, ci) => {
                  const color = CELL_COLOR[cell];
                  if (!color) {
                    return (
                      <div key={ci} style={{ width: 13, height: 13 }} />
                    );
                  }
                  return (
                    <div
                      key={ci}
                      style={{
                        width: 13,
                        height: 13,
                        backgroundColor: color,
                        boxShadow: `0 0 4px ${color}88`,
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Data-source status badges */}
        <div className="flex gap-3">
          <SyncBadge
            label="WATCH"
            done={watchDone}
            active={phase === "watch"}
            color="amber"
          />
          <SyncBadge
            label="NEURAL HELMET"
            done={helmetDone}
            active={phase === "helmet"}
            color="cyan"
          />
          <SyncBadge
            label="DNA"
            done={dnaDone}
            active={phase === "dna"}
            color="green"
          />
        </div>

        {/* Status line */}
        <div className="h-4 text-center">
          {phase === "idle"   && <StatusLine text="Click figure to synchronize"    cls="text-cyan-900 animate-pulse" />}
          {phase === "watch"  && <StatusLine text="Syncing watch sensors…"          cls="text-amber-500" />}
          {phase === "helmet" && <StatusLine text="Reading neural helmet data…"     cls="text-cyan-400" />}
          {phase === "dna"    && <StatusLine text="Fetching DNA from hospital…"     cls="text-green-400" />}
          {phase === "done"   && <StatusLine text="All data synchronised"           cls="text-cyan-300" />}
        </div>
      </div>
    </div>
  );
}

function SyncBadge({
  label,
  done,
  active,
  color,
}: {
  label: string;
  done: boolean;
  active: boolean;
  color: "amber" | "cyan" | "green";
}) {
  const on = done || active;
  const palette = {
    amber: { fg: "#f59e0b", border: "rgba(245,158,11,0.4)", bg: "rgba(120,60,0,0.25)" },
    cyan:  { fg: "#06b6d4", border: "rgba(6,182,212,0.4)",  bg: "rgba(0,60,80,0.25)"  },
    green: { fg: "#22c55e", border: "rgba(34,197,94,0.4)",  bg: "rgba(0,80,30,0.25)"  },
  }[color];

  return (
    <div
      className={`font-mono text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 border transition-all duration-500 ${active ? "animate-pulse" : ""}`}
      style={{
        color:            on ? palette.fg : "rgba(50,60,60,0.6)",
        borderColor:      on ? palette.border : "rgba(30,40,40,0.4)",
        backgroundColor:  on ? palette.bg : "transparent",
      }}
    >
      {done ? "✓ " : "○ "}{label}
    </div>
  );
}

function StatusLine({ text, cls }: { text: string; cls: string }) {
  return (
    <p className={`font-mono text-[10px] tracking-[0.22em] uppercase ${cls}`}>
      {text}
    </p>
  );
}
