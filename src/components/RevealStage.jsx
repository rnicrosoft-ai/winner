import { useState } from "react";
import { HIGH_FIVE_LINES, MAX_DODGES } from "../data/prankData.js";

export default function RevealStage({
  selectedPrize,
  dodges,
  elapsedSeconds,
  onConfettiBurst,
  onReset
}) {
  const [highFives, setHighFives] = useState(0);

  let verdict = "verdict: officially got got (lol)";
  if (dodges >= MAX_DODGES) {
    verdict = "verdict: u really chased that button hard!! respect";
  } else if (dodges === 0) {
    verdict = "verdict: too smart, u used lazy mode!!";
  }

  const highFiveMsg =
    highFives > 0 ? HIGH_FIVE_LINES[(highFives - 1) % HIGH_FIVE_LINES.length] : "";

  function handleHighFive() {
    setHighFives((count) => count + 1);
    onConfettiBurst();
  }

  return (
    <section className="sloppy-window" aria-labelledby="reveal-heading">
      <div className="win-titlebar">
        <span>HAHA_GOTCHA_LOL.txt - Notepad</span>
        <span className="win-controls" aria-hidden="true">
          <span>_</span>
          <span>□</span>
          <span>X</span>
        </span>
      </div>

      <div className="win-body">
        <div className="reveal-boom" aria-hidden="true">
          😂🎉😂
        </div>
        <h2 id="reveal-heading" className="gotcha-title">
          HAHA GOTCHA!! U GOT PRANKED!!
        </h2>
        <p className="sub-rant">
          sorry bro ur <strong>{selectedPrize.title}</strong> is not real (and my cousin does not
          know computers).
        </p>

        <div className="safe-box">
          <strong>chill, everything is 100% safe!</strong> nothing was downloaded, no weird alarms,
          and literally <strong>0 bytes</strong> of personal data were asked for, stored, or sent
          anywhere. just ur friend messing with u!
        </div>

        <div className="paint-cert">
          <div className="cert-head">*** OFFICIAL CERTIFIKATE (made in MS Paint) ***</div>
          <div className="stats-row">
            <div className="stat-card">
              <span className="stat-num">{dodges}</span>
              <span className="stat-lbl">button dodges</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">{elapsedSeconds}s</span>
              <span className="stat-lbl">seconds wasted</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">0 B</span>
              <span className="stat-lbl">data collected</span>
            </div>
          </div>
          <p className="cert-verdict">{verdict}</p>
        </div>

        <div className="receipt-box">
          <div className="receipt-head">🧾 OFFICIAL RECEIPT (print on imaginary paper)</div>
          <div className="receipt-row">
            <span>{selectedPrize.title}</span>
            <span>$0.00</span>
          </div>
          <div className="receipt-row">
            <span>Sharpie Marker (5 cameras)</span>
            <span>$0.00</span>
          </div>
          <div className="receipt-row">
            <span>Charger Adapter (missing)</span>
            <span>$0.00</span>
          </div>
          <div className="receipt-row">
            <span>Express Shipping via Pigeon</span>
            <span>$0.00</span>
          </div>
          <div className="receipt-row">
            <span>Invisible Bubble Wrap</span>
            <span>$0.00</span>
          </div>
          <div className="receipt-row">
            <span>Personal Data Taken</span>
            <span>0 bytes</span>
          </div>
          <div className="receipt-total">
            <span>TOTAL U OWE:</span>
            <span>$0.00 (just 1 laugh)</span>
          </div>
        </div>

        <div className="reveal-buttons">
          <button type="button" className="ugly-cta small-cta" onClick={handleHighFive}>
            ✋ gimme my hi-five
          </button>
          <button type="button" className="win95-btn" onClick={onReset}>
            ↺ prank again!!
          </button>
        </div>

        <p className="highfive-line" aria-live="polite">
          {highFiveMsg}
        </p>
      </div>
    </section>
  );
}
