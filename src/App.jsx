import { useCallback, useRef, useState } from "react";
import ConfettiCanvas from "./components/ConfettiCanvas.jsx";
import FloatingPandaDoor from "./components/FloatingPandaDoor.jsx";
import IntroStage from "./components/IntroStage.jsx";
import LoadingStage from "./components/LoadingStage.jsx";
import RevealStage from "./components/RevealStage.jsx";
import { MARQUEE_ITEMS, PRIZES, SECOND_MARQUEE_ITEMS } from "./data/prankData.js";

// Harmless parody prank app built with React.
// Zero network calls, zero storage, zero cookies, zero data collection.

export default function App() {
  const [stage, setStage] = useState("intro");
  const [selectedPrize, setSelectedPrize] = useState(PRIZES[0]);
  const [dodges, setDodges] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(1);
  const [burstId, setBurstId] = useState(0);
  const startedAtRef = useRef(Date.now());

  const handleDodge = useCallback(() => {
    setDodges((count) => count + 1);
  }, []);

  const handleClaim = useCallback(() => {
    setStage("loading");
  }, []);

  const handleLoadingComplete = useCallback(() => {
    const seconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    setElapsedSeconds(seconds);
    setStage("reveal");
    setBurstId((id) => id + 1);
  }, []);

  const handleConfettiBurst = useCallback(() => {
    setBurstId((id) => id + 1);
  }, []);

  const handleReset = useCallback(() => {
    startedAtRef.current = Date.now();
    setDodges(0);
    setElapsedSeconds(1);
    setStage("intro");
  }, []);

  const repeatedMarquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  const repeatedMarquee2 = [...SECOND_MARQUEE_ITEMS, ...SECOND_MARQUEE_ITEMS];

  return (
    <>
      <ConfettiCanvas burstId={burstId} />

      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-track">
          {repeatedMarquee.map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      <div className="marquee-bar marquee-bar-2" aria-hidden="true">
        <div className="marquee-track marquee-reverse">
          {repeatedMarquee2.map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      <main className="page">
        {stage === "intro" && (
          <IntroStage
            selectedPrize={selectedPrize}
            onSelectPrize={setSelectedPrize}
            dodges={dodges}
            onDodge={handleDodge}
            onClaim={handleClaim}
          />
        )}

        {stage === "loading" && (
          <LoadingStage selectedPrize={selectedPrize} onComplete={handleLoadingComplete} />
        )}

        {stage === "reveal" && (
          <RevealStage
            selectedPrize={selectedPrize}
            dodges={dodges}
            elapsedSeconds={elapsedSeconds}
            onConfettiBurst={handleConfettiBurst}
            onReset={handleReset}
          />
        )}
      </main>

      <FloatingPandaDoor onConfettiBurst={handleConfettiBurst} />
    </>
  );
}
