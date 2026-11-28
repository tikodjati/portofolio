"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PLAYGROUND_CHALLENGES, PLAYGROUND_COPY } from "../../data/playground";
import { useSite } from "../../components/SiteProvider";

const STORAGE_KEY = "portfolio-playground-reviewed";

export default function PlaygroundPage() {
  const { lang } = useSite();
  const pt = PLAYGROUND_COPY[lang];

  const [tierFilter, setTierFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [codeView, setCodeView] = useState("vulnerable");
  const [reviewedIds, setReviewedIds] = useState([]);
  const [copied, setCopied] = useState(false);

  const [flagInput, setFlagInput] = useState("");
  const [flagState, setFlagState] = useState("idle");
  const [flagMessage, setFlagMessage] = useState("");

  const workbenchHeadingRef = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setReviewedIds(parsed);
      }
    } catch (err) {
      // Ignore storage read errors in restricted environments.
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && PLAYGROUND_CHALLENGES.some((c) => c.id === hash)) {
        setSelectedId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const filteredChallenges = useMemo(() => {
    if (tierFilter === "all") return PLAYGROUND_CHALLENGES;
    return PLAYGROUND_CHALLENGES.filter((c) => c.tier === tierFilter);
  }, [tierFilter]);

  const activeChallenge = useMemo(
    () => PLAYGROUND_CHALLENGES.find((c) => c.id === selectedId) || null,
    [selectedId]
  );

  const reviewedCount = reviewedIds.length;
  const reviewedPct = Math.round((reviewedCount / PLAYGROUND_CHALLENGES.length) * 100);

  const openChallenge = (id) => {
    setSelectedId(id);
    setCodeView("vulnerable");
    setCopied(false);
    setFlagInput("");
    setFlagState("idle");
    setFlagMessage("");
    try {
      window.history.replaceState(null, "", `#${id}`);
    } catch (err) {
      // Ignore history restriction errors.
    }
    requestAnimationFrame(() => workbenchHeadingRef.current?.focus());
  };

  const closeWorkbench = () => {
    setSelectedId(null);
    setFlagState("idle");
    setFlagMessage("");
    try {
      window.history.replaceState(null, "", "/playground");
    } catch (err) {
      // Ignore history restriction errors.
    }
  };

  const toggleReviewed = (id) => {
    setReviewedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        // Ignore storage write errors.
      }
      return next;
    });
  };

  const handleCopyCode = async () => {
    if (!activeChallenge) return;
    const text =
      codeView === "vulnerable"
        ? activeChallenge.vulnerableCode
        : activeChallenge.defensiveCode;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      setCopied(false);
    }
  };

  const handleFlagSubmit = async (e) => {
    e.preventDefault();
    const raw = flagInput.trim();
    if (!raw) {
      setFlagState("error");
      setFlagMessage(pt.flagErrorEmpty);
      return;
    }

    if (!/^FLAG\{[^}\s]+\}$/.test(raw)) {
      setFlagState("error");
      setFlagMessage(pt.flagErrorFormat);
      return;
    }

    const apiEndpoint = process.env.NEXT_PUBLIC_PLAYGROUND_API;
    if (!apiEndpoint) {
      // TODO: Configure NEXT_PUBLIC_PLAYGROUND_API to validate submitted flags server-side.
      setFlagState("unconfigured");
      setFlagMessage(pt.flagUnconfigured);
      return;
    }

    setFlagState("loading");
    setFlagMessage(pt.verifyingFlag);
    try {
      const res = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: activeChallenge.id,
          flag: raw,
        }),
      });
      if (!res.ok) {
        setFlagState("error");
        setFlagMessage(pt.flagNetworkError);
        return;
      }
      const data = await res.json();
      if (data && data.verified) {
        setFlagState("success");
        setFlagMessage(data.message || "Verified");
        if (!reviewedIds.includes(activeChallenge.id)) {
          toggleReviewed(activeChallenge.id);
        }
      } else {
        setFlagState("error");
        setFlagMessage((data && data.message) || pt.flagErrorFormat);
      }
    } catch (err) {
      setFlagState("error");
      setFlagMessage(pt.flagNetworkError);
    }
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="band-plain">
        <div className="container">
          <div className="playground-header">
            <div>
              <p className="section-eyebrow">{pt.eyebrow}</p>
              <h1 className="notebook-title">{pt.title}</h1>
              <p className="notebook-intro">{pt.intro}</p>
            </div>

            <div className="playground-progress-card">
              <div className="progress-meta-row">
                <span>{pt.progressLabel}</span>
                <span>
                  {reviewedCount} / {PLAYGROUND_CHALLENGES.length}
                </span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label={pt.progressLabel}
                aria-valuenow={reviewedPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="progress-fill" style={{ width: `${reviewedPct}%` }} />
              </div>
            </div>
          </div>

          {!activeChallenge ? (
            <>
              <div
                className="filter-row"
                role="group"
                aria-label={pt.tierFilterLabel}
              >
                {pt.tiers.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={tierFilter === tier.id}
                    onClick={() => setTierFilter(tier.id)}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>

              {filteredChallenges.length === 0 ? (
                <div className="empty-box">
                  <p style={{ fontWeight: 500 }}>{pt.emptyTitle}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                    {pt.emptyHint}
                  </p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setTierFilter("all")}
                  >
                    {pt.resetFilter}
                  </button>
                </div>
              ) : (
                <div className="challenge-grid">
                  {filteredChallenges.map((ch) => {
                    const isDone = reviewedIds.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        className="challenge-card"
                        onClick={() => openChallenge(ch.id)}
                      >
                        <div className="challenge-card-top">
                          <span className="module-num">#{ch.num}</span>
                          <span className="tag-chip">{ch.tier}</span>
                        </div>
                        <h2 className="challenge-card-title">{ch.title}</h2>
                        <p className="challenge-card-summary">{ch.summary[lang]}</p>
                        <div className="challenge-card-foot">
                          <span className="project-file">{ch.moduleRef}</span>
                          <span
                            className={`status-pill ${isDone ? "is-active" : ""}`}
                          >
                            {isDone ? pt.reviewedBadge : pt.unreviewedBadge}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="workbench-wrap">
              <div className="workbench-topbar">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={closeWorkbench}
                >
                  {pt.backToGrid}
                </button>
                <div className="workbench-badges">
                  <span className="tag-chip">{activeChallenge.tier}</span>
                  <Link href={activeChallenge.moduleAnchor} className="btn-secondary">
                    {pt.relatedModuleLabel}: {activeChallenge.moduleRef}
                  </Link>
                </div>
              </div>

              <div className="workbench-head">
                <p className="section-eyebrow">
                  {pt.workbenchEyebrow} #{activeChallenge.num}
                </p>
                <h2
                  ref={workbenchHeadingRef}
                  tabIndex={-1}
                  className="section-heading"
                >
                  {activeChallenge.title}
                </h2>
                <p className="section-lead">{activeChallenge.objective[lang]}</p>
              </div>

              <div className="code-panel">
                <div className="code-panel-bar">
                  <div
                    className="segmented-control"
                    role="group"
                    aria-label={pt.patternGroupLabel}
                  >
                    <button
                      type="button"
                      className="segmented-btn"
                      aria-pressed={codeView === "vulnerable"}
                      onClick={() => setCodeView("vulnerable")}
                    >
                      {pt.vulnerableTab}
                    </button>
                    <button
                      type="button"
                      className="segmented-btn"
                      aria-pressed={codeView === "defensive"}
                      onClick={() => setCodeView("defensive")}
                    >
                      {pt.defensiveTab}
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleCopyCode}
                  >
                    {copied ? pt.copiedCode : pt.copyCode}
                  </button>
                </div>

                <pre className="playground-code-pre">
                  <code>
                    {(codeView === "vulnerable"
                      ? activeChallenge.vulnerableCode
                      : activeChallenge.defensiveCode
                    )
                      .split("\n")
                      .map((line, i) => (
                        <span key={i} className="code-line">
                          <span className="code-line-num" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{line}</span>
                        </span>
                      ))}
                  </code>
                </pre>
              </div>

              <details className="phase-details" open>
                <summary className="phase-summary">
                  <span>{pt.learningSummary}</span>
                  <span className="tag-chip">{activeChallenge.moduleRef}</span>
                </summary>
                <p className="workbench-mechanism">{activeChallenge.mechanism[lang]}</p>
                <div className="workbench-cmd-box">
                  <code>{activeChallenge.localCommand}</code>
                </div>
              </details>

              <div className="flag-panel">
                <div className="flag-panel-head">
                  <div>
                    <h3 className="flag-panel-title">{pt.flagSectionTitle}</h3>
                    <p className="flag-panel-note">{pt.flagSectionNote}</p>
                  </div>
                  <button
                    type="button"
                    className={
                      reviewedIds.includes(activeChallenge.id)
                        ? "btn-primary"
                        : "btn-secondary"
                    }
                    onClick={() => toggleReviewed(activeChallenge.id)}
                  >
                    {reviewedIds.includes(activeChallenge.id)
                      ? pt.unmarkReviewed
                      : pt.markReviewed}
                  </button>
                </div>

                <form className="flag-form" onSubmit={handleFlagSubmit} noValidate>
                  <div className="flag-field">
                    <label htmlFor="playground-flag-input" className="flag-label">
                      {pt.flagLabel}
                    </label>
                    <input
                      id="playground-flag-input"
                      type="text"
                      className="flag-input"
                      value={flagInput}
                      onChange={(e) => {
                        setFlagInput(e.target.value);
                        if (flagState !== "idle") {
                          setFlagState("idle");
                          setFlagMessage("");
                        }
                      }}
                      placeholder={pt.flagPlaceholder}
                      autoComplete="off"
                      spellCheck={false}
                      aria-invalid={flagState === "error"}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={flagState === "loading"}
                  >
                    {flagState === "loading" ? pt.verifyingFlag : pt.submitFlag}
                  </button>
                </form>

                {flagMessage && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`notice-box flag-status-${flagState}`}
                    style={{ marginTop: "14px", marginBottom: 0 }}
                  >
                    {flagMessage}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
