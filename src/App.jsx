import { useEffect, useRef, useState } from "react";
import {
  Gift,
  Wallet,
  ClipboardCheck,
  CheckCircle2,
} from "lucide-react";

import giftCardImage from "./assets/gift-card-front.png";
import wingsLogo from "./assets/wings-logo.png";
import "./App.css";

const benefits = [
  {
    icon: Gift,
    title: "For Every Occasion",
    description:
      "Birthdays, holidays, celebrations or simply a reason to surprise someone.",
  },
  {
    icon: Wallet,
    title: "Your Gift, Your Amount",
    description:
      "Load your gift card with any amount you'd like. Just let our staff know your desired balance.",
  },
  {
    icon: ClipboardCheck,
    title: "Easy to Purchase",
    description:
      "Simply stop by our front desk and our staff will take care of the rest.",
  },
];

const validFor = [
  "Public Skate",
  "Cosmic Skate",
  "Stick & Puck",
  "Open Hockey",
  "Adult Hockey League",
  "In-House Leagues",
  "Adult Hockey Classes",
  "Lunchtime Hockey",
  "Learn to Skate",
  "Learn to Play",
  "Pro Shop Products & Services",
  "Food & Beverage*",
  "Birthday Parties",
  "Special Events",
];

function App() {
  const giftStageRef = useRef(null);

  // Open the gift box the first time it scrolls into view.
  // Browsers without IntersectionObserver just show it opened.
  const [giftOpen, setGiftOpen] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const stage = giftStageRef.current;

    if (!stage || giftOpen) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGiftOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(stage);

    return () => observer.disconnect();
  }, [giftOpen]);

  return (
    <div className="site-wrapper">
      <main>
        {/* HERO SECTION */}

        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />

          <div className="container hero-grid">
            <div className="hero-content">
              <h1>
                Wings Arena
                <br />
                <span>Gift Cards</span>
              </h1>

              <p>
                Give them something to look forward to.
                Wings Arena gift cards are a great way to
                celebrate any occasion and share the
                excitement of the ice.
              </p>
            </div>

            <div className="hero-visual">
              <div
                className="card-decoration decoration-one"
                aria-hidden="true"
              />
              <div
                className="card-decoration decoration-two"
                aria-hidden="true"
              />

              <div
                className="gift-card-stack"
                aria-hidden="true"
              >
                <div className="gift-card-back">
                  <div className="magnetic-strip" />

                  <div className="back-card-text">
                    WINGS ARENA
                  </div>
                </div>

                <div className="gift-card-front">
                  <img
                    src={giftCardImage}
                    alt=""
                    className="gift-card-image"
                  />
                </div>
              </div>

              <div className="launch-label visual-caption">
                <span className="launch-dot" />
                NOW AVAILABLE
              </div>
            </div>
          </div>
        </section>

        {/* PROMOTIONAL SECTION */}

        <section
          className="benefits-section"
          id="about-gift-cards"
        >
          <div className="container">
            <div className="section-heading centered">
              <h2>A Gift for Every Occasion.</h2>

              <p>
                From first-time skaters to lifelong hockey
                players, give the ice enthusiast in your
                life something they'll enjoy.
              </p>
            </div>

            <div className="benefits-grid">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <article
                    className="benefit-card"
                    key={benefit.title}
                  >
                    <div className="benefit-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <h3>{benefit.title}</h3>

                    <p>{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* VALID FOR SECTION */}

        <section className="valid-section">
          <div className="container">
            <div className="section-heading centered">
              <h2>Your Gift Goes Further.</h2>

              <p>
                Wings Arena gift cards can be used toward
                any of the following:
              </p>
            </div>

            <ul className="valid-list">
              {validFor.map((item) => (
                <li className="valid-item" key={item}>
                  <CheckCircle2
                    size={18}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p className="valid-footnote">
              *Gift cards may not be used for alcohol.
            </p>
          </div>
        </section>

        {/* HOW TO PURCHASE SECTION */}

        <section
          className={`purchase-section${giftOpen ? " is-open" : ""}`}
        >
          <div className="container">
            <div className="gift-stage" ref={giftStageRef}>
              <div className="gift-shadow" aria-hidden="true" />

              {/* Lid with the bow; pops off first */}
              <div className="gift-lid" aria-hidden="true">
                <svg
                  className="gift-bow"
                  viewBox="10 16 220 94"
                >
                  <defs>
                    <linearGradient id="bow-sheen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff5a7a" />
                      <stop offset="45%" stopColor="#e3093f" />
                      <stop offset="100%" stopColor="#9c0022" />
                    </linearGradient>

                    <linearGradient id="bow-inside" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5c0014" />
                      <stop offset="100%" stopColor="#8f0025" />
                    </linearGradient>

                    <linearGradient id="bow-tail" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#b8002c" />
                      <stop offset="100%" stopColor="#e3093f" />
                    </linearGradient>

                    <linearGradient id="bow-knot" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#b8002c" />
                      <stop offset="50%" stopColor="#ff4d6d" />
                      <stop offset="100%" stopColor="#b8002c" />
                    </linearGradient>
                  </defs>

                  <g stroke="#8a001f" strokeWidth="1.2">
                    {/* Tails */}
                    <path
                      fill="url(#bow-tail)"
                      d="M112,74 C106,84 98,94 88,104 L97,102 L100,109 C108,99 116,90 126,78 Z"
                    />
                    <path
                      fill="url(#bow-tail)"
                      d="M128,74 C134,84 142,94 152,104 L143,102 L140,109 C132,99 124,90 114,78 Z"
                    />

                    {/* Left loop (darker opening is the inside of the ribbon) */}
                    <path
                      fill="url(#bow-sheen)"
                      d="M112,64 C96,40 60,18 34,26 C12,33 10,62 30,74 C50,86 88,80 112,76 Z"
                    />
                    <path
                      fill="url(#bow-inside)"
                      d="M104,66 C90,48 62,34 44,38 C28,42 28,60 42,66 C58,73 86,72 104,70 Z"
                    />

                    {/* Right loop */}
                    <path
                      fill="url(#bow-sheen)"
                      d="M128,64 C144,40 180,18 206,26 C228,33 230,62 210,74 C190,86 152,80 128,76 Z"
                    />
                    <path
                      fill="url(#bow-inside)"
                      d="M136,66 C150,48 178,34 196,38 C212,42 212,60 198,66 C182,73 154,72 136,70 Z"
                    />

                    {/* Knot */}
                    <rect
                      fill="url(#bow-knot)"
                      x="107"
                      y="58"
                      width="26"
                      height="24"
                      rx="7"
                    />
                  </g>

                  {/* Satin highlights along the top of each loop */}
                  <g
                    fill="none"
                    stroke="#ffd0da"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.6"
                  >
                    <path d="M100,52 C84,38 60,30 44,32" />
                    <path d="M140,52 C156,38 180,30 196,32" />
                  </g>

                  {/* Folds where the ribbon wraps the knot */}
                  <g
                    fill="none"
                    stroke="#8a001f"
                    strokeWidth="1.2"
                    opacity="0.7"
                  >
                    <path d="M113,60 C111,66 111,74 113,80" />
                    <path d="M127,60 C129,66 129,74 127,80" />
                  </g>
                </svg>
              </div>

              {/* Gift card: rises out, comes forward, flips to the message */}
              <div className="gift-card-rise">
                <div className="gift-card-flip">
                  <div
                    className="gift-card-face gift-card-cover"
                    aria-hidden="true"
                  >
                    <img src={giftCardImage} alt="" />
                  </div>

                  <div className="gift-card-face gift-card-message">
                    <div className="gift-card-text">
                      <img
                        src={wingsLogo}
                        alt="Wings Arena"
                        className="gift-card-logo"
                      />

                      <h2>Unwrap The Excitement!</h2>

                      <p>
                        Stop By The Front Desk To Get
                        Yours Today!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="gift-box" aria-hidden="true" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
