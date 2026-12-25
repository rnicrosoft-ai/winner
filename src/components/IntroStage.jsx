import { useRef, useState } from "react";
import { MAX_DODGES, PRIZES, TAUNTS, TESTIMONIALS } from "../data/prankData.js";
import {
  AwardsRow,
  CousinChat,
  CyberCafeStatus,
  FakeAdsStrip,
  FakeAuthButtons,
  FakeGuestbook,
  FakeMusicPlayer,
  FakeOfficeAddress,
  FaqAndTerms,
  GadgetShowcase,
  GaliNoticeBoard,
  LocalShopBanner,
  LuckyNumberBox,
  RiggedRating,
  RiggedWheel,
  TeenDevNotes,
  TeenNavBar
} from "./ExtrasPack.jsx";

function SketchySeal() {
  return (
    <svg
      className="sketchy-seal"
      viewBox="0 0 120 120"
      width="92"
      height="92"
      aria-label="Hilariously fake hand-drawn verified seal"
      role="img"
    >
      <polygon
        points="60,6 74,26 98,18 92,43 114,58 92,72 99,97 74,90 60,114 45,91 20,98 27,73 6,59 27,44 21,19 46,27"
        fill="#ffff00"
        stroke="#ff0000"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <text
        x="60"
        y="50"
        textAnchor="middle"
        fontSize="14"
        fontWeight="900"
        fill="#0000ff"
        fontFamily="Comic Sans MS, Chalkboard SE, cursive"
      >
        100%
      </text>
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fontSize="15"
        fontWeight="900"
        fill="#ff0000"
        fontFamily="Comic Sans MS, Chalkboard SE, cursive"
      >
        REAL*
      </text>
      <text
        x="60"
        y="83"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#000000"
        fontFamily="Courier New, monospace"
      >
        trust bro
      </text>
    </svg>
  );
}

export default function IntroStage({
  selectedPrize,
  onSelectPrize,
  dodges,
  onDodge,
  onClaim
}) {
  const arenaRef = useRef(null);
  const buttonRef = useRef(null);
  const [btnPos, setBtnPos] = useState(null);
  const [secretMsg, setSecretMsg] = useState("");

  const taunt = TAUNTS[Math.min(dodges, TAUNTS.length - 1)];
  const canClaimNow = dodges >= MAX_DODGES;

  function moveButton() {
    const arena = arenaRef.current;
    const button = buttonRef.current;
    if (!arena || !button) {
      onDodge();
      return;
    }

    const arenaRect = arena.getBoundingClientRect();
    const btnRect = button.getBoundingClientRect();
    const pad = 8;

    const maxLeft = Math.max(pad, arenaRect.width - btnRect.width - pad);
    const maxTop = Math.max(pad, arenaRect.height - btnRect.height - pad);

    const curLeft = btnPos ? btnPos.left : btnRect.left - arenaRect.left;
    const curTop = btnPos ? btnPos.top : btnRect.top - arenaRect.top;

    let nextLeft = Math.random() * maxLeft;
    let nextTop = Math.random() * maxTop;

    for (let i = 0; i < 6; i += 1) {
      const dist = Math.hypot(nextLeft - curLeft, nextTop - curTop);
      if (dist > 60) break;
      nextLeft = Math.random() * maxLeft;
      nextTop = Math.random() * maxTop;
    }

    setBtnPos({ left: Math.round(nextLeft), top: Math.round(nextTop) });
    onDodge();
  }

  function handlePointerEnter(event) {
    if (event.pointerType === "mouse" && !canClaimNow) {
      moveButton();
    }
  }

  function handleButtonClick() {
    if (!canClaimNow) {
      moveButton();
      return;
    }
    onClaim();
  }

  return (
    <section className="sloppy-window" aria-labelledby="main-heading">
      <div className="win-titlebar">
        <span>free_prize_final_FINAL_v2.html - Notepad</span>
        <span className="win-controls" aria-hidden="true">
          <span>_</span>
          <span>□</span>
          <span>X</span>
        </span>
      </div>

      <div className="win-body">
        <LocalShopBanner />
        <TeenNavBar />
        <TeenDevNotes />

        <div className="top-row">
          <div className="counter-chip">VISITORS: 000007 (6 were me refreshing)</div>
          <span className="slow-blink-tag">★ NEW!! ★</span>
          <SketchySeal />
        </div>

        <h1 id="main-heading" className="wordart-headline">
          CONGRATS!! U WON <span className="yellow-slab">FREE eyePhone &amp; MyPad*</span>!!!
        </h1>

        <GadgetShowcase />

        <p className="sub-rant">
          OMG STOP EVERYTHING!! ur lucky number got picked for a <u>TOTALLY REAL*</u>{" "}
          <strong>eyePhone 99 Pro Max + MyPad Air</strong> (100% genuine cardboard &amp; foil
          edition, NOT affiliated with any fruit company)!! no card no email... just claim fast
          before my wifi cuts out!!
        </p>

        <FakeMusicPlayer />
        <CyberCafeStatus />
        <AwardsRow />
        <FakeAuthButtons />

        <div className="prize-grid" role="radiogroup" aria-label="Choose your fake prize">
          {PRIZES.map((prize, index) => {
            const isSelected = selectedPrize.id === prize.id;
            return (
              <button
                key={prize.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`prize-box tilt-${index % 4}${isSelected ? " picked" : ""}`}
                onClick={() => onSelectPrize(prize)}
              >
                <span className="prize-emoji" aria-hidden="true">
                  {prize.icon}
                </span>
                <span className="prize-name">{prize.title}</span>
                <span className="prize-desc">{prize.desc}</span>
                {isSelected && <span className="picked-stamp">&lt;&lt; CHOSEN!!</span>}
              </button>
            );
          })}
        </div>

        <div className="selected-strip" aria-live="polite">
          u picked: <strong>{selectedPrize.title}</strong> (nice choice bro)
        </div>

        <div className="taunt-banner" aria-live="polite">
          &gt;&gt;&gt; {taunt} &lt;&lt;&lt;
        </div>

        <div className="arena" ref={arenaRef}>
          <button
            ref={buttonRef}
            type="button"
            className={`ugly-cta${btnPos ? " dodging" : ""}`}
            style={btnPos ? { left: `${btnPos.left}px`, top: `${btnPos.top}px` } : undefined}
            onPointerEnter={handlePointerEnter}
            onClick={handleButtonClick}
          >
            {canClaimNow ? "OK FINE CLAIM IT!!" : "CLICK HERE 2 CLAIM FREE!!"}
          </button>
        </div>

        <button type="button" className="crappy-link" onClick={onClaim}>
          click here if button keeps running away (lazy mode)
        </button>

        <RiggedWheel />
        <LuckyNumberBox />
        <GaliNoticeBoard />
        <CousinChat />
        <RiggedRating />
        <FakeAdsStrip />

        <div className="testimonials">
          <div className="testi-title">REAL* REVIEWS FROM 100% REAL PEOPLE:</div>
          <div className="testi-list">
            {TESTIMONIALS.map((item) => (
              <p key={item.author} className="testi-item">
                <span className="testi-stars">{item.stars}</span> &ldquo;{item.quote}&rdquo;{" "}
                <strong>{item.author}</strong>
              </p>
            ))}
          </div>
        </div>

        <FakeGuestbook />
        <FaqAndTerms />
        <FakeAuthButtons compact />
        <FakeOfficeAddress />

        <footer className="fineprint">
          <div>* maybe off by like 999,999,998 people (math is hard)</div>
          <div>
            ** built in 100% pure joking spirit. ZERO data collected, ZERO cookies, ZERO weird
            stuff.
          </div>
          <div>last updated: idk like Tuesday??</div>
          <div className="construction-bar">🚧 SITE UNDER CONSTRUCTION SINCE 2004 🚧</div>
          <div className="secret-wrap">
            <button
              type="button"
              className="secret-btn"
              onClick={() =>
                setSecretMsg("haha why did u click the tiny secret button?! here is a gold star: ⭐")
              }
            >
              dont click this
            </button>
            {secretMsg && <div className="secret-msg">{secretMsg}</div>}
          </div>
        </footer>
      </div>
    </section>
  );
}
