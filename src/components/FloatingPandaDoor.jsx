import { useEffect, useRef, useState } from "react";
import bubuImg from "../assets/bubu.png";

// Client-side easter egg passcode only — NOT for real security.
// Zero network requests, zero storage, zero cookies, zero data sent anywhere.
const SECRET_USER = "panda";
const SECRET_PASS = "290967";

// Edit your custom message shown after unlocking here:
const CUSTOM_UNLOCK_TITLE = "click the doc link ...!";
const CUSTOM_UNLOCK_MESSAGE = "https://docs.google.com/document/d/1eMVjFo9VLVE2TOWDHdTAcARRYWxzSwgY6GtQ29MNMb8/edit?usp=sharing";

export default function FloatingPandaDoor({ onConfettiBurst }) {
  const [open, setOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const btnRef = useRef(null);
  const pausedRef = useRef(false);
  const posRef = useRef({
    x: 24,
    y: 120,
    vx: 1.35,
    vy: 0.95,
    facing: 1
  });

  useEffect(() => {
    pausedRef.current = open;
  }, [open]);

  // Smoothly roam Bubu all over the viewport (bouncing off screen edges)
  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return undefined;

    const getBounds = () => {
      const rect = btn.getBoundingClientRect();
      const w = Math.max(rect.width || 130, 80);
      const h = Math.max(rect.height || 105, 80);
      return {
        maxX: Math.max(8, window.innerWidth - w - 8),
        maxY: Math.max(8, window.innerHeight - h - 8)
      };
    };

    const clamp = () => {
      const { maxX, maxY } = getBounds();
      posRef.current.x = Math.min(Math.max(8, posRef.current.x), maxX);
      posRef.current.y = Math.min(Math.max(8, posRef.current.y), maxY);
      return { maxX, maxY };
    };

    const applyTransform = (wiggle = 0) => {
      const p = posRef.current;
      btn.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${wiggle.toFixed(1)}deg)`;
      const inner = btn.querySelector(".bubu-sticker-wrap");
      if (inner) {
        inner.style.transform = `scaleX(${p.facing})`;
      }
    };

    // Start nicely visible in the lower-right area
    const initialBounds = getBounds();
    posRef.current.x = Math.max(12, initialBounds.maxX - 12);
    posRef.current.y = Math.max(80, initialBounds.maxY - 60);
    posRef.current.vx = window.innerWidth <= 600 ? -1.0 : -1.35;
    posRef.current.vy = window.innerWidth <= 600 ? -0.78 : -0.92;
    posRef.current.facing = -1;
    clamp();
    applyTransform(0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const handleResize = () => {
      clamp();
      applyTransform(0);
    };
    window.addEventListener("resize", handleResize);

    if (reducedMotion) {
      return () => window.removeEventListener("resize", handleResize);
    }

    let rafId = null;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(32, now - lastTime) / 16.67;
      lastTime = now;

      if (!pausedRef.current) {
        const p = posRef.current;
        const { maxX, maxY } = clamp();

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x <= 8) {
          p.x = 8;
          p.vx = Math.abs(p.vx);
          p.facing = 1;
        } else if (p.x >= maxX) {
          p.x = maxX;
          p.vx = -Math.abs(p.vx);
          p.facing = -1;
        }

        if (p.y <= 8) {
          p.y = 8;
          p.vy = Math.abs(p.vy);
        } else if (p.y >= maxY) {
          p.y = maxY;
          p.vy = -Math.abs(p.vy);
        }

        const wiggle = Math.sin(now / 260) * 6;
        applyTransform(wiggle);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleClose() {
    setOpen(false);
    setUnlocked(false);
    setUsername("");
    setPassword("");
    setShowPass(false);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const okUser = username.trim().toLowerCase() === SECRET_USER;
    const okPass = password === SECRET_PASS;

    if (okUser && okPass) {
      setUnlocked(true);
      setUsername("");
      setPassword("");
      setShowPass(false);
      setError("");
      onConfettiBurst();
    } else {
      setError("Bubu gives a soft bonk! Wrong username or password.");
    }
  }

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="floating-bubu-btn"
        onClick={() => setOpen(true)}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") pausedRef.current = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !open) pausedRef.current = false;
        }}
        aria-label="Tap Bubu to get Dudu — open secret login"
        title="Tap bubu to get dudu!"
      >
        <span className="bubu-sticker-wrap">
          <img src={bubuImg} alt="Bubu" className="bubu-avatar-img" draggable="false" />
        </span>
        <span className="floating-bubu-tag">tap bubu to get dudu</span>
      </button>

      {open && (
        <div
          className="bubu-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bubu-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div className="bubu-modal">
            <button
              type="button"
              className="bubu-close-btn"
              onClick={handleClose}
              aria-label="Close"
            >
              ✕
            </button>

            {!unlocked ? (
              <>
                <div className="bubu-winbar">
                  <span>FREE_DUDU_LOGIN_v2.exe (NOT A SCAM)</span>
                </div>

                <h2 id="bubu-modal-title" className="bubu-scam-title">
                  FREE DUDU PORTAL!!1!
                </h2>
                <p className="bubu-scam-sub">
                  100% legit no fake!! enter secret panda kode below 2 get dudu fast (trust bro)
                </p>

                <form className="bubu-form" onSubmit={handleSubmit} autoComplete="off">
                  <label className="bubu-label" htmlFor="bubu-username">
                    SECRET USERNAME:
                  </label>
                  <input
                    id="bubu-username"
                    name="secret-club-user"
                    type="text"
                    className="bubu-input"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="what's your spirit animal..."
                    autoComplete="off"
                    required
                  />

                  <label className="bubu-label" htmlFor="bubu-password">
                    SECRET PASSKODE:
                  </label>
                  <div className="bubu-pass-row">
                    <input
                      id="bubu-password"
                      name="secret-club-pass"
                      type={showPass ? "text" : "password"}
                      className="bubu-input"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="enter your 6-digit password"
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="bubu-toggle-btn"
                      onClick={() => setShowPass((v) => !v)}
                    >
                      {showPass ? "Hide" : "Show"}
                    </button>
                  </div>

                  {error && (
                    <p className="bubu-error" role="alert">
                      {error}
                    </p>
                  )}

                  <button type="submit" className="bubu-scam-btn">
                    CLAIM FREE DUDU NOW!!
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="bubu-winbar">
                  <span>SECRET_DUDU_UNLOCKED.txt</span>
                </div>

                <h2 id="bubu-modal-title" className="bubu-title">
                  {CUSTOM_UNLOCK_TITLE}
                </h2>
                <p className="bubu-subtitle" style={{ whiteSpace: "pre-line" }}>
                  {/^https?:\/\//i.test(CUSTOM_UNLOCK_MESSAGE.trim()) ? (
                    <a
                      href={CUSTOM_UNLOCK_MESSAGE.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bubu-unlock-link"
                    >
                      {CUSTOM_UNLOCK_MESSAGE}
                    </a>
                  ) : (
                    CUSTOM_UNLOCK_MESSAGE
                  )}
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
