import { useEffect, useState } from "react";
import { LOADING_STEPS } from "../data/prankData.js";

export default function LoadingStage({ selectedPrize, onComplete }) {
  const [progress, setProgress] = useState({
    pct: 0,
    text: "starting up old laptop..."
  });

  useEffect(() => {
    let stepIdx = 0;
    let timerId = null;

    function nextStep() {
      if (stepIdx >= LOADING_STEPS.length) {
        timerId = setTimeout(onComplete, 450);
        return;
      }

      const step = LOADING_STEPS[stepIdx];
      setProgress(step);
      stepIdx += 1;

      const delay = step.pct === 99 ? 1100 : 650;
      timerId = setTimeout(nextStep, delay);
    }

    timerId = setTimeout(nextStep, 450);

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [onComplete]);

  return (
    <section className="sloppy-window" aria-live="polite" aria-labelledby="loading-heading">
      <div className="win-titlebar">
        <span>loading_prize_DO_NOT_TOUCH.exe (Not Really)</span>
        <span className="win-controls" aria-hidden="true">
          <span>_</span>
          <span>□</span>
          <span>X</span>
        </span>
      </div>

      <div className="win-body loading-body">
        <div className="wobbly-gift" aria-hidden="true">
          📦
        </div>
        <h2 id="loading-heading" className="wordart-sub">
          HOLD ON!! GETTING UR STUFF...
        </h2>
        <p className="sub-rant">
          {selectedPrize.emoji} <strong>{selectedPrize.title}</strong>
        </p>

        <div
          className="win95-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress.pct}
        >
          <div className="win95-fill" style={{ width: `${progress.pct}%` }} />
        </div>

        <div className="loading-meta">
          <span>{progress.text}</span>
          <strong>{progress.pct}%</strong>
        </div>

        <p className="loading-hint">plz do not blink while this bar moves (jk u can blink)</p>
      </div>
    </section>
  );
}
