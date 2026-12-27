"use client";

import { useState } from "react";
import { Music, Pause, Play } from "lucide-react";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { useSignalMode } from "@/hooks/useSignalMode";
import { showToast, toggleSignalMode } from "@/lib/ui-events";
import { Terminal } from "@/components/terminal/Terminal";
import { SignalScope } from "./SignalScope";

export function InstrumentPanel() {
  const [paused, setPaused] = useState(false);
  const musicMode = useSignalMode();
  const { effective } = useMotionPreference();
  const running = effective === "standard" && !paused;

  function handleMusicToggle() {
    const next = toggleSignalMode();
    showToast(next ? "Signal mode: music" : "Signal mode: default");
  }

  return (
    <section className="instrument" aria-label="Live terminal and signal monitor">
      <div className="instrument-head">
        <span className="instrument-title">
          <span className="instrument-status-dot" aria-hidden="true" />
          sumit@portfolio: ~
        </span>
        <span className="instrument-controls">
          <button
            type="button"
            className="instrument-control"
            aria-label={musicMode ? "Switch signal to default waveform" : "Switch signal to music mode"}
            aria-pressed={musicMode}
            title={musicMode ? "Signal mode: music" : "Signal mode: default"}
            onClick={handleMusicToggle}
          >
            <Music size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="instrument-control"
            aria-label={paused ? "Resume signal animation" : "Pause signal animation"}
            aria-pressed={paused}
            title={paused ? "Resume signal" : "Pause signal"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <Play size={14} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Pause size={14} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </span>
      </div>
      <div className="instrument-signal">
        <span className="instrument-signal-label">
          ch1 {musicMode ? "music / 120 bpm" : "signal / 4.6 hz"}
        </span>
        <SignalScope paused={paused} />
        <span className="instrument-signal-scale">
          {running ? "live" : "paused"}
        </span>
      </div>
      <div className="instrument-body">
        <Terminal variant="inline" />
      </div>
    </section>
  );
}
