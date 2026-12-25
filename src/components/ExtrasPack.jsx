import { useEffect, useRef, useState } from "react";
import {
  AWARDS,
  COUSIN_CHAT_OPTIONS,
  FAKE_ADS,
  FAKE_AUTH_BUTTONS,
  FAQS,
  GALI_NEWS,
  GUESTBOOK_ENTRIES,
  LUCKY_LINES,
  SHOP_STATUS_BUTTONS,
  SILLY_TERMS,
  TEEN_NAV_LINKS,
  WHEEL_SLICES
} from "../data/prankData.js";

export function GadgetShowcase() {
  return (
    <div className="gadget-showcase" aria-label="Hilariously fake drawn phone and tablet parody">
      <div className="gadget-card tilt-left">
        <span className="gadget-badge">100% CARDBOARD*</span>
        <svg viewBox="0 0 110 150" width="90" height="122" aria-hidden="true">
          <rect
            x="16"
            y="10"
            width="78"
            height="130"
            rx="16"
            fill="#d9c3a3"
            stroke="#000000"
            strokeWidth="4"
          />
          <rect
            x="24"
            y="18"
            width="36"
            height="42"
            rx="8"
            fill="#444444"
            stroke="#000000"
            strokeWidth="2.5"
          />
          <circle cx="33" cy="28" r="5" fill="#111111" stroke="#00ffff" strokeWidth="1.5" />
          <circle cx="49" cy="28" r="5" fill="#111111" stroke="#00ffff" strokeWidth="1.5" />
          <circle cx="33" cy="40" r="5" fill="#111111" stroke="#00ffff" strokeWidth="1.5" />
          <circle cx="49" cy="40" r="5" fill="#111111" stroke="#00ffff" strokeWidth="1.5" />
          <circle cx="41" cy="52" r="4" fill="#ffff00" stroke="#000000" strokeWidth="1.5" />
          <text
            x="55"
            y="95"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            fill="#cc0000"
            fontFamily="Comic Sans MS, cursive"
          >
            eyePhone
          </text>
          <text
            x="55"
            y="110"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#000080"
            fontFamily="Courier New, monospace"
          >
            99 PRO MAX
          </text>
          <text
            x="55"
            y="124"
            textAnchor="middle"
            fontSize="7"
            fill="#333333"
            fontFamily="Courier New, monospace"
          >
            (drawn in pen)
          </text>
        </svg>
        <div className="gadget-caption">
          <strong>eyePhone 99 Ultra*</strong>
          <span>5 cameras + 1 torch sticker!</span>
        </div>
      </div>

      <div className="gadget-plus" aria-hidden="true">
        +
      </div>

      <div className="gadget-card tilt-right">
        <span className="gadget-badge alt">SHINY FOIL*</span>
        <svg viewBox="0 0 155 120" width="128" height="100" aria-hidden="true">
          <rect
            x="8"
            y="10"
            width="139"
            height="100"
            rx="10"
            fill="#c0c0c0"
            stroke="#000000"
            strokeWidth="4"
          />
          <rect
            x="17"
            y="19"
            width="121"
            height="82"
            rx="4"
            fill="#e6f7ff"
            stroke="#000080"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <text
            x="77"
            y="50"
            textAnchor="middle"
            fontSize="15"
            fontWeight="900"
            fill="#ff0000"
            fontFamily="Impact, sans-serif"
          >
            MyPad AIR*
          </text>
          <text
            x="77"
            y="68"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#000080"
            fontFamily="Courier New, monospace"
          >
            &quot;touchscreen&quot; = tape
          </text>
          <text
            x="77"
            y="84"
            textAnchor="middle"
            fontSize="8"
            fill="#008000"
            fontFamily="Comic Sans MS, cursive"
          >
            battery: infinity (fake)
          </text>
        </svg>
        <div className="gadget-caption">
          <strong>MyPad Air Mega*</strong>
          <span>extra-glossy tiffin lid screen!</span>
        </div>
      </div>
    </div>
  );
}

export function LocalShopBanner() {
  return (
    <div className="local-shop-banner">
      <div className="shop-name">★ SHARMA &amp; CO. CYBER CAFE + FREE PRIZE CORNER ★</div>
      <div className="shop-details">
        Opp. Chai Stall • Behind Big Banyan Tree • Next to Puncture Shop
      </div>
      <div className="shop-hours">
        OPEN: whenever bijli comes | CLOSED: during cricket match &amp; lunch (2–4 PM)
      </div>
    </div>
  );
}

export function CyberCafeStatus() {
  const [statusMsg, setStatusMsg] = useState("tap any button to check dukaan ka live haal:");

  return (
    <div className="extra-box shop-status-box">
      <div className="extra-title">🏪 LIVE DUKAAN STATUS (updated by Raju)</div>
      <div className="shop-status-grid">
        {SHOP_STATUS_BUTTONS.map((btn) => (
          <button
            key={btn.id}
            type="button"
            className="win95-btn mini-btn"
            onClick={() => setStatusMsg(btn.reply)}
          >
            {btn.label}
          </button>
        ))}
      </div>
      <div className="shop-status-readout" aria-live="polite">
        {statusMsg}
      </div>
    </div>
  );
}

export function GaliNoticeBoard() {
  return (
    <div className="extra-box notice-board-box">
      <div className="extra-title">📌 COLONY NOTICE BOARD (very urgent gali news)</div>
      <ul className="notice-list">
        {GALI_NEWS.map((item) => (
          <li key={item.text} className="notice-item">
            <span className="notice-tag">{item.tag}</span> {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LuckyNumberBox() {
  const [lucky, setLucky] = useState(null);

  function generate() {
    const num = Math.floor(Math.random() * 99) + 1;
    const line = LUCKY_LINES[Math.floor(Math.random() * LUCKY_LINES.length)];
    setLucky({ num, line });
  }

  return (
    <div className="extra-box lucky-box">
      <div className="extra-title">🔮 CHACHA&apos;S LUCKY NUMBER (100% tukka)</div>
      <button type="button" className="ugly-cta small-cta" onClick={generate}>
        🎲 GET MY LUCKY NO.
      </button>
      {lucky && (
        <div className="lucky-result" aria-live="polite">
          <div className="lucky-num">#{lucky.num}</div>
          <div className="lucky-line">{lucky.line}</div>
        </div>
      )}
    </div>
  );
}

export function FakeOfficeAddress() {
  return (
    <div className="local-address-card">
      <strong>📍 HEAD OFFICE (imaginary):</strong>
      <div>Shop #0, Ground Floor, Behind That One Pothole, Near Gol Chakkar</div>
      <div>Pin: 000000 • Landline: dead since 2016 • Xerox: Rs. 2 (kal se)</div>
    </div>
  );
}

export function TeenNavBar() {
  const [navMsg, setNavMsg] = useState("");

  return (
    <nav className="teen-navbar" aria-label="Goofy fake navigation">
      <div className="teen-nav-links">
        {TEEN_NAV_LINKS.map((link, i) => (
          <button
            key={link.id}
            type="button"
            className={`teen-nav-btn nav-tilt-${i % 3}`}
            onClick={() => setNavMsg(`${link.label}: ${link.msg}`)}
          >
            {link.label}
          </button>
        ))}
      </div>
      {navMsg && (
        <div className="teen-nav-msg" aria-live="polite">
          {navMsg}
        </div>
      )}
    </nav>
  );
}

export function FakeMusicPlayer() {
  const [status, setStatus] = useState("STOPPED (no music file found lol)");

  return (
    <div className="teen-music-box">
      <div className="teen-music-title">🎵 EPIC BACKGROUND MUSIC: darude_sandstorm_final.mp3</div>
      <div className="teen-music-controls">
        <button
          type="button"
          className="win95-btn mini-btn"
          onClick={() => setStatus("ERROR: i forgot to download the song. hum it urself!")}
        >
          ▶ PLAY
        </button>
        <button
          type="button"
          className="win95-btn mini-btn"
          onClick={() => setStatus("PAUSED (even tho nothing was playing)")}
        >
          ⏸ PAUSE
        </button>
        <button
          type="button"
          className="win95-btn mini-btn"
          onClick={() => setStatus("VOLUME: 999% (jk its 0% silent)")}
        >
          🔊 MAX VOL
        </button>
      </div>
      <div className="teen-music-status" aria-live="polite">
        {status}
      </div>
    </div>
  );
}

export function TeenDevNotes() {
  return (
    <div className="teen-dev-notes" aria-hidden="true">
      <span className="dev-tag">&lt;b&gt;bold text test&lt;/b&gt;</span>
      <span className="dev-tag">help i forgot how to center this div</span>
      <span className="dev-tag">TODO: make it look cool (done??)</span>
    </div>
  );
}

export function FakeGuestbook() {
  const [note, setNote] = useState("");

  return (
    <div className="extra-box guestbook-box">
      <div className="extra-title">📖 MY COOL GUESTBOOK (read only cuz i broke the button)</div>
      <div className="guestbook-list">
        {GUESTBOOK_ENTRIES.map((entry, idx) => (
          <div key={entry.name} className={`guestbook-item gb-${idx % 2}`}>
            <div className="gb-meta">
              <strong>{entry.name}</strong> <span>({entry.date})</span>
            </div>
            <div className="gb-text">{entry.text}</div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="chat-q-btn"
        onClick={() => setNote("cant sign guestbook!! no database, zero data collected. leave a thumbs up in ur mind 👍")}
      >
        + SIGN GUESTBOOK (probably broken)
      </button>
      {note && (
        <div className="gb-note" aria-live="polite">
          {note}
        </div>
      )}
    </div>
  );
}

export function FakeAuthButtons({ compact = false }) {
  const [reply, setReply] = useState("");
  const buttons = compact ? FAKE_AUTH_BUTTONS.slice(0, 5) : FAKE_AUTH_BUTTONS;

  return (
    <div className={`fake-auth-bar${compact ? " compact" : ""}`}>
      <div className="fake-auth-label">
        {compact
          ? "forgot to login?? here r more random buttons:"
          : "too many buttons? pick a fake LOGIN / SIGN IN / SIGN UP (none collect data):"}
      </div>
      <div className="fake-auth-grid">
        {buttons.map((btn, i) => (
          <button
            key={btn.id}
            type="button"
            className={`auth-parody-btn auth-style-${i % 4}`}
            onClick={() => setReply(`${btn.label} -> ${btn.reply}`)}
          >
            {btn.label}
          </button>
        ))}
      </div>
      {reply && (
        <div className="auth-parody-reply" aria-live="polite">
          {reply}
        </div>
      )}
    </div>
  );
}

export function AwardsRow() {
  return (
    <div className="awards-row" aria-label="Self-awarded fake badges">
      {AWARDS.map((award, i) => (
        <span key={award} className={`award-stamp award-${i % 3}`}>
          ★ {award}
        </span>
      ))}
    </div>
  );
}

export function RiggedWheel() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState("press SPIN 2 test ur very fair luck!!");
  const spinTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    };
  }, []);

  function spin() {
    if (spinning) return;
    setSpinning(true);
    setResult("spinning real fast... hold onto ur socks...");

    const idx = Math.floor(Math.random() * WHEEL_SLICES.length);
    const sliceAngle = 360 / WHEEL_SLICES.length;
    const targetMod = 360 - (idx * sliceAngle + sliceAngle / 2);
    const extraTurns = 360 * (4 + Math.floor(Math.random() * 2));
    const currentMod = rotation % 360;
    const nextRotation = rotation + extraTurns + ((targetMod - currentMod + 360) % 360);

    setRotation(nextRotation);

    spinTimerRef.current = setTimeout(() => {
      setSpinning(false);
      setResult(`RESULT: ${WHEEL_SLICES[idx].prize}`);
    }, 1800);
  }

  return (
    <div className="extra-box wheel-box">
      <div className="extra-title">🎡 BONUS: 100% FAIR* SPINNING WHEEL</div>
      <div className="wheel-wrap">
        <div className="wheel-pointer" aria-hidden="true">
          ▼
        </div>
        <div
          className="wheel-disc"
          style={{
            transform: `rotate(${rotation}deg)`,
            background: `conic-gradient(${WHEEL_SLICES.map((s, i) => {
              const start = (i * 100) / WHEEL_SLICES.length;
              const end = ((i + 1) * 100) / WHEEL_SLICES.length;
              return `${s.color} ${start}% ${end}%`;
            }).join(", ")})`
          }}
        >
          {WHEEL_SLICES.map((s, i) => {
            const angle = i * (360 / WHEEL_SLICES.length) + 360 / WHEEL_SLICES.length / 2;
            return (
              <span
                key={s.label}
                className="wheel-label"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-52px)`
                }}
              >
                {s.label}
              </span>
            );
          })}
          <span className="wheel-hub" aria-hidden="true">
            LOL
          </span>
        </div>
      </div>
      <button type="button" className="win95-btn" onClick={spin} disabled={spinning}>
        {spinning ? "SPINNING..." : "SPIN WHEEL 4 FREE!!"}
      </button>
      <p className="wheel-result" aria-live="polite">
        {result}
      </p>
    </div>
  );
}

export function CousinChat() {
  const [messages, setMessages] = useState([
    {
      from: "Cousin_Dave_2004",
      text: "yo welcome 2 my totally real website!! click a question below (no typing allowed, I forgot how inputs work)"
    }
  ]);

  function ask(item) {
    setMessages((prev) => [
      ...prev.slice(-4),
      { from: "U", text: item.q },
      { from: "Cousin_Dave_2004", text: item.a }
    ]);
  }

  return (
    <div className="extra-box chat-box">
      <div className="extra-title">💬 &ldquo;LIVE&rdquo; SUPPORT CHAT (definitely not fake)</div>
      <div className="chat-log" aria-live="polite">
        {messages.map((m, idx) => (
          <div key={`${m.from}-${idx}`} className={`chat-line ${m.from === "U" ? "me" : "them"}`}>
            <strong>{m.from}:</strong> {m.text}
          </div>
        ))}
      </div>
      <div className="chat-buttons">
        {COUSIN_CHAT_OPTIONS.map((item) => (
          <button key={item.q} type="button" className="chat-q-btn" onClick={() => ask(item)}>
            {item.q}
          </button>
        ))}
      </div>
    </div>
  );
}

export function RiggedRating() {
  const [selected, setSelected] = useState(5);
  const [note, setNote] = useState("plz rate us honestly (only 5 stars allowed lol)");

  function handleRate(star) {
    setSelected(5);
    if (star < 5) {
      setNote(`oops u clicked ${star} star(s) by mistake!! auto-fixed it to 5 stars for u!`);
    } else {
      setNote("THANK U!! 5/5 stars!! my mom is so proud right now!");
    }
  }

  return (
    <div className="extra-box rating-box">
      <div className="extra-title">⭐ RATE THIS AMAZING WEBSITE:</div>
      <div className="stars-row" role="group" aria-label="Rate this joke website">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star-btn${star <= selected ? " lit" : ""}`}
            onClick={() => handleRate(star)}
            aria-label={`Rate ${star} stars`}
          >
            ★
          </button>
        ))}
      </div>
      <p className="rating-note" aria-live="polite">
        {note}
      </p>
    </div>
  );
}

export function FakeAdsStrip() {
  const [adToast, setAdToast] = useState("");

  return (
    <div className="extra-box ads-box">
      <div className="extra-title">📢 OTHER TOTALLY LEGIT OFFERS (not real ads)</div>
      <div className="ads-grid">
        {FAKE_ADS.map((ad) => (
          <button
            key={ad.id}
            type="button"
            className="fake-ad"
            onClick={() => setAdToast(`${ad.title} -> ${ad.msg}`)}
          >
            <span className="ad-tag">{ad.tag}</span>
            <span className="ad-title">{ad.title}</span>
            <span className="ad-sub">{ad.sub}</span>
          </button>
        ))}
      </div>
      {adToast && (
        <div className="ad-toast" aria-live="polite">
          {adToast}
        </div>
      )}
    </div>
  );
}

export function FaqAndTerms() {
  return (
    <div className="extra-box faq-box">
      <div className="extra-title">❓ FREQUENTLY ASKED QUESTIONS (mostly by me)</div>
      <div className="faq-list">
        {FAQS.map((item) => (
          <details key={item.q} className="faq-item">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>

      <div className="terms-head">📜 VERY IMPORTANT TERMS &amp; CONDITIONS (plz squint):</div>
      <div className="terms-scroll" tabIndex={0}>
        {SILLY_TERMS.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
