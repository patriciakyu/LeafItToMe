"use client";

import { useState } from "react";

export default function Home() {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">(
    "idle"
  );
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [waitlistCount, setWaitlistCount] = useState(4927);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function runScan() {
    if (scanState !== "idle") return;
    setScanState("scanning");
    setTimeout(() => setScanState("done"), 1700);
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Something went wrong. Try again.");
        return;
      }

      setSubmitted(true);
      setWaitlistCount((c) => c + 1);
      setStatus("idle");
    } catch {
      setStatus("error");
      setErrorMsg("Couldn't reach the server. Try again.");
    }
  }

  return (
    <>
      <header>
        <div className="nav">
          <div className="brand">
            <svg className="mark" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2C8 2 3 9 3 17c0 7 5 12 13 13 8-1 13-6 13-13C29 9 24 2 16 2Z"
                fill="#8bc26a"
                opacity="0.9"
              />
              <path
                d="M16 6c-2 6-2 14 0 22"
                stroke="#132217"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            Leaf It To Me
          </div>
          <button
            className="nav-cta"
            onClick={() =>
              document
                .getElementById("signup")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Get early access
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <span className="eyebrow">
            <span className="dot"></span>Free on Android · beta spots open
          </span>
          <div className="hero-grid">
            <div>
              <h1>
                Your plants can&apos;t talk.
                <br />
                Now there&apos;s an app that <em>listens anyway</em>.
              </h1>
              <p className="sub">
                Snap a leaf, get an instant diagnosis. Leaf It To Me spots
                diseases, nutrient gaps, and pests before they spread, then
                hands you a treatment plan you can actually follow.
              </p>
              <div className="hero-actions">
                <button
                  className="btn-primary"
                  onClick={() =>
                    document
                      .getElementById("signup")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Join the waitlist
                </button>
                <span className="store-note">📱 Android · Free forever</span>
              </div>
              <div className="stat-row">
                <div className="stat">
                  <b>2.3s</b>
                  <span>avg. diagnosis time</span>
                </div>
                <div className="stat">
                  <b>140+</b>
                  <span>conditions recognized</span>
                </div>
                <div className="stat">
                  <b>4.9k</b>
                  <span>plant parents waitlisted</span>
                </div>
              </div>
            </div>

            <div className="scan-card">
              <div className="frame-label">
                <span>◉ live demo</span>
                <span>tap the leaf</span>
              </div>
              <div
                className={`scan-stage${scanState === "scanning" ? " scanning" : ""}`}
                onClick={runScan}
              >
                <svg viewBox="0 0 300 375" xmlns="http://www.w3.org/2000/svg">
                  <rect width="300" height="375" fill="#1c3122" />
                  <path
                    d="M150 40 C 70 90, 55 200, 150 330 C 245 200, 230 90, 150 40 Z"
                    fill="#4f7d43"
                  />
                  <path
                    d="M150 60 L150 315"
                    stroke="#2f5227"
                    strokeWidth="3"
                    opacity="0.6"
                  />
                  <path
                    d="M150 100 L100 130 M150 100 L200 130 M150 150 L95 180 M150 150 L205 180 M150 200 L100 235 M150 200 L200 235 M150 250 L110 280 M150 250 L190 280"
                    stroke="#2f5227"
                    strokeWidth="2"
                    opacity="0.5"
                    fill="none"
                  />
                  <g
                    className={`spots${scanState === "done" ? " show" : ""}`}
                  >
                    <circle cx="120" cy="140" r="9" fill="#8a5a2e" />
                    <circle cx="175" cy="190" r="12" fill="#8a5a2e" />
                    <circle cx="130" cy="230" r="7" fill="#a5672f" />
                    <circle cx="165" cy="260" r="10" fill="#8a5a2e" />
                  </g>
                </svg>
                <div className="scan-line"></div>
                <div
                  className={`tap-hint${scanState !== "idle" ? " hidden" : ""}`}
                >
                  tap to scan this leaf ↑
                </div>
              </div>
              <div
                className={`result-card${scanState === "done" ? " show" : ""}`}
              >
                <div className="result-head">
                  <b>Early blight detected</b>
                  <span className="pill">action needed</span>
                </div>
                <p>
                  Dark concentric spots on lower leaves — classic
                  early-stage fungal blight. Caught now, this plant makes a
                  full recovery.
                </p>
                <div className="confidence-bar">
                  <div
                    className={`confidence-fill${scanState === "done" ? " show" : ""}`}
                  ></div>
                </div>
                <div className="conf-label">
                  <span>Confidence</span>
                  <span>94%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} style={{ display: "contents" }}>
              <span>Leaf blight</span>
              <span>Powdery mildew</span>
              <span>Nitrogen deficiency</span>
              <span>Aphid damage</span>
              <span>Root rot</span>
              <span>Iron chlorosis</span>
              <span>Spider mites</span>
              <span>Sunscald</span>
            </span>
          ))}
        </div>
      </div>

      <section id="how">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">How it works</span>
            <h2>
              From worried glance to <em>treatment plan</em>, in three taps.
            </h2>
            <p>
              No plant science degree required. Just a phone camera and a
              leaf that&apos;s telling you something&apos;s wrong.
            </p>
          </div>
          <div className="steps">
            <div className="step">
              <svg
                className="ico"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8bc26a"
                strokeWidth="1.6"
              >
                <path d="M4 8V6a2 2 0 0 1 2-2h2M20 8V6a2 2 0 0 0-2-2h-2M4 16v2a2 2 0 0 0 2 2h2M20 16v2a2 2 0 0 1-2 2h-2" />
                <circle cx="12" cy="12" r="3.5" />
              </svg>
              <span className="num">01</span>
              <h3>Snap a photo</h3>
              <p>
                Point your camera at any leaf, flower, or stem that looks
                off. Good lighting helps, but the model&apos;s forgiving.
              </p>
            </div>
            <div className="step">
              <svg
                className="ico"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8bc26a"
                strokeWidth="1.6"
              >
                <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
                <circle cx="12" cy="12" r="4" />
              </svg>
              <span className="num">02</span>
              <h3>Get an instant read</h3>
              <p>
                The model cross-checks visual patterns against thousands of
                known conditions and identifies the species, in seconds.
              </p>
            </div>
            <div className="step">
              <svg
                className="ico"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8bc26a"
                strokeWidth="1.6"
              >
                <path d="M9 12l2 2 4-4M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
              </svg>
              <span className="num">03</span>
              <h3>Follow the fix</h3>
              <p>
                A step-by-step recovery plan lands in your dashboard, with
                reminders so you actually follow through this time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--canopy-800)",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">What&apos;s inside</span>
            <h2>
              Everything a plant doctor keeps in their{" "}
              <em>back pocket</em>.
            </h2>
          </div>
          <div className="bento">
            <div className="card big">
              <h3>Diagnosis that explains itself</h3>
              <p>
                Not just &quot;leaf spot&quot; — the reasoning behind it, so
                you learn your plant&apos;s patterns instead of just chasing
                symptoms.
              </p>
              <div className="tag-row">
                <span className="tag">Disease ID</span>
                <span className="tag">Pest detection</span>
                <span className="tag">Nutrient gaps</span>
              </div>
            </div>
            <div className="card small">
              <h3>Species ID</h3>
              <p>
                Not sure what you&apos;re growing? Point and find out, down
                to the cultivar when possible.
              </p>
            </div>
            <div className="card small">
              <h3>Care reminders</h3>
              <p>
                Watering, feeding, and repotting nudges tuned to your
                specific plant and climate.
              </p>
            </div>
            <div className="card big">
              <h3>Your plant collection, tracked</h3>
              <p>
                A living dashboard for every plant you own — recovery
                progress, health trends, and care history in one place.
              </p>
              <div className="dash-mock">
                <div className="plant-row">
                  <div
                    className="plant-dot"
                    style={{ background: "rgba(139,194,106,0.18)" }}
                  >
                    🌿
                  </div>
                  <div className="plant-info">
                    <b>Monstera — living room</b>
                    <span>Recovering · day 6 of 14</span>
                  </div>
                  <div className="health-bar">
                    <i
                      style={{
                        width: "68%",
                        background: "var(--leaf-400)",
                      }}
                    ></i>
                  </div>
                </div>
                <div className="plant-row">
                  <div
                    className="plant-dot"
                    style={{ background: "rgba(240,138,93,0.15)" }}
                  >
                    🍅
                  </div>
                  <div className="plant-info">
                    <b>Tomato — balcony</b>
                    <span>Needs attention · blight flagged</span>
                  </div>
                  <div className="health-bar">
                    <i
                      style={{
                        width: "34%",
                        background: "var(--coral-400)",
                      }}
                    ></i>
                  </div>
                </div>
                <div className="plant-row">
                  <div
                    className="plant-dot"
                    style={{ background: "rgba(242,201,76,0.18)" }}
                  >
                    🌵
                  </div>
                  <div className="plant-info">
                    <b>Barrel cactus — desk</b>
                    <span>Thriving</span>
                  </div>
                  <div className="health-bar">
                    <i
                      style={{
                        width: "96%",
                        background: "var(--sun-400)",
                      }}
                    ></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="quote-strip">
            <q>
              &quot;I&apos;ve killed three basil plants in my life. Leaf It
              To Me caught the fourth one&apos;s nitrogen deficiency before
              I&apos;d even noticed the yellowing. It&apos;s still alive.
              I&apos;m shocked too.&quot;
            </q>
            <cite>— beta tester, balcony gardener, Quezon City</cite>
          </div>
        </div>
      </section>

      <section className="capture" id="signup">
        <div className="wrap">
          <span className="kicker">Early access</span>
          <h2>
            Be the first to <em>leaf it to us</em>.
          </h2>
          <p className="lead">
            We&apos;re opening the Android beta in waves. Drop your email
            and we&apos;ll send your invite the moment your spot opens up,
            free, no strings.
          </p>

          {!submitted && (
            <form className="signup-form" onSubmit={handleSignup}>
              <input
                type="email"
                placeholder="you@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading"}
              />
              <button type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Sending…" : "Notify me"}
              </button>
            </form>
          )}
          {status === "error" && (
            <p style={{ color: "var(--coral-400)", fontSize: 13, marginTop: 10 }}>
              {errorMsg}
            </p>
          )}

          <div className={`success-box${submitted ? " show" : ""}`}>
            <b>You&apos;re on the list 🌱</b>
            <span>
              Check your inbox for a confirmation, we&apos;ll email your
              invite as soon as your wave opens.
            </span>
          </div>

          <div className="counter-row">
            <div className="avatars">
              <div className="a" style={{ background: "#8bc26a", color: "#132217" }}>
                JM
              </div>
              <div className="a" style={{ background: "#f2c94c", color: "#132217" }}>
                RT
              </div>
              <div className="a" style={{ background: "#f08a5d", color: "#132217" }}>
                AL
              </div>
              <div className="a" style={{ background: "#5c8a52", color: "#faf6ec" }}>
                +
              </div>
            </div>
            <span>{waitlistCount.toLocaleString()} plant parents already waitlisted</span>
          </div>
          <p className="fine">
            Android only at launch · iOS coming later · unsubscribe anytime
          </p>
        </div>
      </section>

      <footer>
        <div className="brand">
          <svg
            className="mark"
            viewBox="0 0 32 32"
            fill="none"
            width="24"
            height="24"
          >
            <path
              d="M16 2C8 2 3 9 3 17c0 7 5 12 13 13 8-1 13-6 13-13C29 9 24 2 16 2Z"
              fill="#8bc26a"
              opacity="0.9"
            />
          </svg>
          Leaf It To Me
        </div>
        <p>MADE FOR EVERY GARDENER WHO&apos;S EVER ASKED &quot;WHAT&apos;S WRONG WITH YOU&quot;</p>
      </footer>
    </>
  );
}
