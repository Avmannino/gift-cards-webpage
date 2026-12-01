import {
  Gift,
  Wallet,
  ClipboardCheck,
  Store,
} from "lucide-react";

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
    title: "Simple to Request",
    description:
      "Submit your request and our team will follow up to finalize your purchase.",
  },
];

function App() {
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
                  <div className="gift-card-pattern" />

                  <img
                    src={wingsLogo}
                    alt=""
                    className="card-logo"
                  />

                  <span className="gift-card-label">
                    GIFT CARD
                  </span>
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

        {/* HOW TO PURCHASE SECTION */}

        <section className="purchase-section">
          <div className="container purchase-inner">
            <div className="purchase-icon">
              <Store size={28} strokeWidth={1.8} />
            </div>

            <h2>Visit Our Front Desk</h2>

            <p>
              To purchase a Wings Arena gift card, please
              visit our front desk.{" "}
              <span className="no-wrap">
                Our staff will be happy to help.
              </span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
