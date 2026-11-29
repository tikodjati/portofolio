"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSite } from "../../components/SiteProvider";
import {
  PLAYGROUND_PHASES,
  PLAYGROUND_COPY,
  PLAYGROUND_CHALLENGES,
} from "../../data/playground";

const STORAGE_KEY = "kartiko_playground_reviewed_v2";
const FLAG_REGEX = /^FLAG\{[A-Za-z0-9_:-]{6,64}\}$/;
const DEFAULT_PHASE_ID = "phase-1";

function renderNumberedCode(source) {
  const lines = source.split("\n");
  return lines.map((line, idx) => (
    <span key={idx} className="code-line">
      <span className="code-line-num" aria-hidden="true">
        {String(idx + 1).padStart(2, "0")}
      </span>
      <span className="code-line-text">{line.length ? line : " "}</span>
    </span>
  ));
}

export default function PlaygroundPage() {
  const { lang } = useSite();
  const pt = PLAYGROUND_COPY[lang] || PLAYGROUND_COPY.en;

  const [selectedPhaseId, setSelectedPhaseId] = useState(DEFAULT_PHASE_ID);
  const [tierFilter, setTierFilter] = useState("all");
  const [activeId, setActiveId] = useState(null);
  const [codeTab, setCodeTab] = useState("challenge");
  const [copiedId, setCopiedId] = useState(null);
  const [reviewedIds, setReviewedIds] = useState([]);
  const [flagInput, setFlagInput] = useState("");
  const [flagState, setFlagState] = useState({ status: "idle", message: "" });

  const phaseTabRefs = useRef([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setReviewedIds(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }

    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;

      const phaseMatch = PLAYGROUND_PHASES.find((p) => p.id === hash);
      if (phaseMatch) {
        setSelectedPhaseId(phaseMatch.id);
        setActiveId(null);
        setFlagInput("");
        setFlagState({ status: "idle", message: "" });
        return;
      }

      const chMatch = PLAYGROUND_CHALLENGES.find((c) => c.id === hash);
      if (chMatch) {
        setSelectedPhaseId(chMatch.phaseId || DEFAULT_PHASE_ID);
        setActiveId(chMatch.id);
        setCodeTab("challenge");
        setFlagInput("");
        setFlagState({ status: "idle", message: "" });
      }
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const currentPhase =
    PLAYGROUND_PHASES.find((p) => p.id === selectedPhaseId) || PLAYGROUND_PHASES[0];
  const isPhaseActive = currentPhase.status === "active";

  const phaseChallenges = PLAYGROUND_CHALLENGES.filter(
    (c) => (c.phaseId || DEFAULT_PHASE_ID) === currentPhase.id
  );

  const filteredChallenges =
    tierFilter === "all"
      ? phaseChallenges
      : phaseChallenges.filter((c) => c.tier.toLowerCase() === tierFilter);

  const activeChallenge = isPhaseActive
    ? PLAYGROUND_CHALLENGES.find((c) => c.id === activeId) || null
    : null;

  const selectPhase = (phaseId) => {
    setSelectedPhaseId(phaseId);
    setActiveId(null);
    setCodeTab("challenge");
    setFlagInput("");
    setFlagState({ status: "idle", message: "" });
    window.history.replaceState(null, "", `/playground#${phaseId}`);
  };

  const onPhaseTabKeyDown = (e, idx) => {
    const total = PLAYGROUND_PHASES.length;
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % total;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + total) % total;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = total - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const targetPhase = PLAYGROUND_PHASES[nextIdx];
    selectPhase(targetPhase.id);
    phaseTabRefs.current[nextIdx]?.focus();
  };

  const openChallenge = (id) => {
    setSelectedPhaseId(DEFAULT_PHASE_ID);
    setActiveId(id);
    setCodeTab("challenge");
    setFlagInput("");
    setFlagState({ status: "idle", message: "" });
    window.history.replaceState(null, "", `/playground#${id}`);
  };

  const closeChallenge = () => {
    setActiveId(null);
    setFlagInput("");
    setFlagState({ status: "idle", message: "" });
    window.history.replaceState(null, "", "/playground#phase-1");
  };

  const toggleReviewed = (id) => {
    setReviewedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const copySource = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  const onSubmitFlag = async (e) => {
    e.preventDefault();
    if (!activeChallenge) return;

    const trimmed = flagInput.trim();
    if (!trimmed) {
      setFlagState({ status: "error", message: pt.flagEmptyError });
      return;
    }

    if (!FLAG_REGEX.test(trimmed)) {
      setFlagState({ status: "error", message: pt.flagFormatError });
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_PLAYGROUND_API;
    if (!endpoint) {
      setFlagState({ status: "unconfigured", message: pt.flagUnconfigured });
      return;
    }

    setFlagState({ status: "loading", message: pt.flagChecking });
    try {
      const res = await fetch(`${endpoint.replace(/\/$/, "")}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: activeChallenge.id,
          flag: trimmed,
        }),
      });
      if (!res.ok) {
        setFlagState({ status: "error", message: pt.flagNetworkError });
        return;
      }
      const data = await res.json();
      if (data?.verified) {
        setFlagState({ status: "verified", message: pt.flagVerified });
      } else {
        setFlagState({ status: "error", message: pt.flagRejected });
      }
    } catch {
      setFlagState({ status: "error", message: pt.flagNetworkError });
    }
  };

  const totalPhase1 = PLAYGROUND_CHALLENGES.length;
  const basicCount = phaseChallenges.filter((c) => c.tier === "Basic").length;
  const auditorCount = phaseChallenges.filter((c) => c.tier === "Auditor").length;
  const reviewedCount = reviewedIds.filter((id) =>
    phaseChallenges.some((c) => c.id === id)
  ).length;

  const isFlagOk = flagState.status === "verified";
  const displayedCode = activeChallenge
    ? codeTab === "defensive"
      ? activeChallenge.defensiveCode
      : activeChallenge.playableCode
    : "";

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="playground-page-section">
        <div className="container">
          <div className="playground-page-header">
            <div className="playground-subnav">
              <Link href="/" className="editorial-link">
                &larr; {pt.backHome}
              </Link>
              <Link href="/learn#solana-roadmap" className="editorial-link">
                {pt.viewRoadmap} &rarr;
              </Link>
            </div>

            <div className="section-eyebrow">{pt.pageTag}</div>
            <h1 className="notebook-title">{pt.title}</h1>
            <p className="notebook-intro">{pt.lead}</p>
          </div>

          <div
            className="phase-roadmap-bar"
            aria-label={pt.phasesHeading}
          >
            <div className="phase-bar-head">
              <span className="meta-heading" style={{ marginBottom: 0 }}>
                {pt.phasesHeading}
              </span>
              <span className="phase-bar-hint">{pt.phaseSwitchHint}</span>
            </div>

            <div
              className="phase-tabs"
              role="tablist"
              aria-label={pt.phasesHeading}
            >
              {PLAYGROUND_PHASES.map((phase, idx) => {
                const selected = phase.id === currentPhase.id;
                const isOpenPhase = phase.status === "active";
                return (
                  <button
                    key={phase.id}
                    ref={(el) => {
                      phaseTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${phase.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${phase.id}`}
                    tabIndex={selected ? 0 : -1}
                    className={`phase-tab ${selected ? "active" : ""} ${
                      isOpenPhase ? "is-open" : "is-locked"
                    }`}
                    onClick={() => selectPhase(phase.id)}
                    onKeyDown={(e) => onPhaseTabKeyDown(e, idx)}
                  >
                    <span className="phase-tab-top">
                      <span className="phase-tab-num">{phase.label[lang]}</span>
                      <span
                        className={`phase-status-badge ${
                          isOpenPhase ? "active" : "coming"
                        }`}
                      >
                        {isOpenPhase ? pt.activePhaseBadge : pt.comingSoonBadge}
                      </span>
                    </span>
                    <span className="phase-tab-title">{phase.title[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`panel-${currentPhase.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${currentPhase.id}`}
            className="playground-workspace"
          >
            {!isPhaseActive ? (
              <div className="coming-soon-card">
                <div className="coming-soon-top">
                  <span className="status-pill">
                    {currentPhase.label[lang]} · {pt.comingSoonBadge}
                  </span>
                  <span className="tag-chip">{currentPhase.progress[lang]}</span>
                </div>
                <h2 className="coming-soon-title">
                  {currentPhase.title[lang]}
                </h2>
                <p className="coming-soon-lead">{currentPhase.summary[lang]}</p>

                <div className="coming-soon-notice">
                  <strong>{pt.comingSoonNoticeTitle}</strong>
                  <p>{pt.comingSoonNoticeBody}</p>
                </div>

                <div className="coming-soon-scope">
                  <div className="coming-soon-scope-label">
                    {pt.comingSoonScopeLabel}
                  </div>
                  <ul className="coming-soon-scope-list">
                    {currentPhase.scope.map((item) => (
                      <li key={item} className="tag-chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="coming-soon-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => selectPhase("phase-1")}
                  >
                    &larr; {pt.backToGrid}
                  </button>
                  <Link href={currentPhase.learnHref} className="btn-secondary">
                    {pt.viewRoadmap}
                  </Link>
                </div>
              </div>
            ) : !activeChallenge ? (
              <>
                <div className="phase-overview-card">
                  <div className="phase-overview-main">
                    <div className="phase-overview-top">
                      <span className="status-pill is-active">
                        {currentPhase.label[lang]} · {pt.activePhaseBadge}
                      </span>
                      <span className="tag-chip">
                        {currentPhase.progress[lang]}
                      </span>
                    </div>
                    <h2 className="phase-overview-title">
                      {currentPhase.title[lang]}
                    </h2>
                    <p className="phase-overview-desc">
                      {currentPhase.summary[lang]}
                    </p>
                  </div>

                  <div className="playground-progress-card">
                    <div className="playground-stat-item">
                      <span className="playground-stat-label">
                        {pt.progressLabel}
                      </span>
                      <span className="playground-stat-val">01-08</span>
                    </div>
                    <div className="playground-stat-item">
                      <span className="playground-stat-label">
                        {pt.reviewedCountLabel}
                      </span>
                      <span className="playground-stat-val">
                        {reviewedCount} / {totalPhase1}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="filter-row"
                  role="group"
                  aria-label={pt.tierFilterLabel}
                >
                  <button
                    type="button"
                    className="filter-btn"
                    aria-pressed={tierFilter === "all"}
                    onClick={() => setTierFilter("all")}
                  >
                    {pt.tierAll} ({phaseChallenges.length})
                  </button>
                  <button
                    type="button"
                    className="filter-btn"
                    aria-pressed={tierFilter === "basic"}
                    onClick={() => setTierFilter("basic")}
                  >
                    {pt.tierBasic} ({basicCount})
                  </button>
                  <button
                    type="button"
                    className="filter-btn"
                    aria-pressed={tierFilter === "auditor"}
                    onClick={() => setTierFilter("auditor")}
                  >
                    {pt.tierAuditor} ({auditorCount})
                  </button>
                </div>

                {filteredChallenges.length === 0 ? (
                  <div className="empty-box">{pt.emptyState}</div>
                ) : (
                  <div className="challenge-grid">
                    {filteredChallenges.map((ch) => {
                      const isReviewed = reviewedIds.includes(ch.id);
                      const repoStatusLabel =
                        ch.moduleStatus === "Done"
                          ? pt.doneStatus
                          : pt.inProgressStatus;
                      return (
                        <article
                          key={ch.id}
                          id={ch.id}
                          className="challenge-card"
                        >
                          <div className="challenge-card-top">
                            <span className="challenge-num">#{ch.num}</span>
                            <div className="challenge-meta-badges">
                              <span
                                className={`challenge-tier ${
                                  ch.tier === "Auditor" ? "auditor" : "basic"
                                }`}
                              >
                                {ch.tier}
                              </span>
                              <span className="tag-chip">
                                {repoStatusLabel}
                              </span>
                              {isReviewed && (
                                <span className="status-pill is-active">
                                  {pt.reviewedBadge}
                                </span>
                              )}
                            </div>
                          </div>

                          <h3 className="challenge-card-title">{ch.title}</h3>
                          <p className="challenge-card-summary">
                            {ch.summary[lang]}
                          </p>

                          <div className="challenge-card-foot">
                            <Link
                              href={ch.moduleAnchor}
                              className="challenge-module-link"
                            >
                              {ch.moduleRef} &rarr;
                            </Link>
                            <button
                              type="button"
                              className="btn-secondary challenge-open-btn"
                              onClick={() => openChallenge(ch.id)}
                            >
                              {pt.openLab} &rarr;
                            </button>
                          </div>
                        </article>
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
                    className="btn-secondary workbench-back-btn"
                    onClick={closeChallenge}
                  >
                    &larr; {pt.backToGrid}
                  </button>

                  <div className="workbench-badges">
                    <span
                      className={`challenge-tier ${
                        activeChallenge.tier === "Auditor"
                          ? "auditor"
                          : "basic"
                      }`}
                    >
                      {activeChallenge.tier}
                    </span>
                    <span className="tag-chip">
                      {activeChallenge.moduleStatus === "Done"
                        ? pt.doneStatus
                        : pt.inProgressStatus}
                    </span>
                    <Link
                      href={activeChallenge.moduleAnchor}
                      className="tag-chip challenge-module-chip"
                    >
                      {activeChallenge.moduleRef} &rarr;
                    </Link>
                  </div>
                </div>

                <div className="workbench-head">
                  <div className="challenge-num" style={{ marginBottom: "6px" }}>
                    #{activeChallenge.num} · {currentPhase.label[lang]}
                  </div>
                  <h2 className="workbench-title">{activeChallenge.title}</h2>
                  <p className="workbench-summary">
                    {activeChallenge.summary[lang]}
                  </p>

                  <nav
                    className="workbench-jump-nav"
                    aria-label={pt.jumpNavLabel}
                  >
                    <a href="#step-material" className="workbench-jump-link">
                      {pt.jumpToMaterial}
                    </a>
                    <a href="#step-code" className="workbench-jump-link">
                      {pt.jumpToCode}
                    </a>
                    <a href="#step-flag" className="workbench-jump-link">
                      {pt.jumpToFlag}
                    </a>
                  </nav>
                </div>

                {/* STEP 1 FIRST: Complete Module Material & Storytelling */}
                <article id="step-material" className="story-panel">
                  <div className="step-section-head">
                    <span className="step-badge">{pt.storyStepBadge}</span>
                    <Link
                      href={activeChallenge.moduleAnchor}
                      className="challenge-module-link"
                    >
                      {activeChallenge.moduleRef} &rarr;
                    </Link>
                  </div>

                  <div className="story-blocks">
                    <div className="story-block story-block-narrative">
                      <h3 className="story-block-heading">
                        {pt.storyIntroHeading}
                      </h3>
                      <p className="story-block-text">
                        {activeChallenge.story[lang]}
                      </p>
                    </div>

                    <div className="story-block">
                      <h3 className="story-block-heading">
                        {pt.overviewHeading}
                      </h3>
                      <p className="story-block-text">
                        {activeChallenge.learningMaterial.overview[lang]}
                      </p>
                    </div>

                    <div className="lesson-group">
                      <h3 className="lesson-group-title">
                        {pt.coreConceptsHeading}
                      </h3>
                      <div className="lesson-section-list">
                        {activeChallenge.learningMaterial.sections.map(
                          (sec, idx) => (
                            <div key={idx} className="lesson-card">
                              <h4 className="lesson-card-title">
                                {sec.title[lang]}
                              </h4>
                              <p className="lesson-card-body">
                                {sec.body[lang]}
                              </p>
                              {sec.code && (
                                <pre className="lesson-mini-pre">
                                  <code>{sec.code}</code>
                                </pre>
                              )}
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div className="lesson-group">
                      <h3 className="lesson-group-title">
                        {pt.auditNotesHeading}
                      </h3>
                      <div className="audit-notes-list">
                        {activeChallenge.learningMaterial.auditNotes.map(
                          (note, idx) => (
                            <div key={idx} className="audit-note-card">
                              <h4 className="lesson-card-title">
                                {note.title[lang]}
                              </h4>
                              <p className="lesson-card-body">
                                {note.detail[lang]}
                              </p>
                              {note.code && (
                                <pre className="lesson-mini-pre">
                                  <code>{note.code}</code>
                                </pre>
                              )}
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div className="story-block">
                      <h3 className="story-block-heading">
                        {pt.checklistHeading}
                      </h3>
                      <ul className="lesson-checklist">
                        {activeChallenge.learningMaterial.checklist[lang].map(
                          (item, idx) => (
                            <li key={idx}>{item}</li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                </article>

                {/* STEP 2 SECOND: Complete Playable Rust Code after reading the material */}
                <div id="step-code" className="code-panel">
                  <div className="code-step-banner">
                    <span className="step-badge">{pt.codeStepBadge}</span>
                    <p className="code-step-lead">{pt.codeStepLead}</p>
                  </div>

                  <div className="code-panel-bar">
                    <div
                      className="code-tab-group"
                      role="tablist"
                      aria-label={pt.codeStepBadge}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={codeTab === "challenge"}
                        className="tab-btn"
                        onClick={() => setCodeTab("challenge")}
                      >
                        {pt.tabChallenge}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={codeTab === "defensive"}
                        className="tab-btn"
                        onClick={() => setCodeTab("defensive")}
                      >
                        {pt.tabDefensive}
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn-secondary code-copy-btn"
                      onClick={() =>
                        copySource(
                          `${activeChallenge.id}-${codeTab}`,
                          displayedCode
                        )
                      }
                    >
                      {copiedId === `${activeChallenge.id}-${codeTab}`
                        ? pt.copiedCode
                        : pt.copyCode}
                    </button>
                  </div>

                  <pre className="playground-code-pre">
                    <code>{renderNumberedCode(displayedCode)}</code>
                  </pre>

                  <div className="workbench-cmd-strip">
                    <span className="workbench-cmd-label">
                      {pt.localRunLabel}:
                    </span>
                    <code className="workbench-cmd-code">
                      {activeChallenge.localCommand}
                    </code>
                  </div>
                </div>

                {/* STEP 3: Review marker & Flag verifier */}
                <div id="step-flag" className="flag-panel">
                  <div className="flag-panel-head">
                    <div className="flag-panel-heading-group">
                      <span className="step-badge">{pt.flagStepBadge}</span>
                      <h3 className="flag-panel-title">{pt.flagLabel}</h3>
                    </div>
                    <button
                      type="button"
                      className={`btn-secondary ${
                        reviewedIds.includes(activeChallenge.id)
                          ? "is-reviewed-btn"
                          : ""
                      }`}
                      aria-pressed={reviewedIds.includes(activeChallenge.id)}
                      onClick={() => toggleReviewed(activeChallenge.id)}
                    >
                      {reviewedIds.includes(activeChallenge.id)
                        ? pt.reviewedBtnDone
                        : pt.reviewedBtnMark}
                    </button>
                  </div>

                  <form className="flag-form" onSubmit={onSubmitFlag} noValidate>
                    <label htmlFor="playground-flag-input" className="sr-only">
                      {pt.flagLabel}
                    </label>
                    <input
                      id="playground-flag-input"
                      type="text"
                      className="flag-input"
                      value={flagInput}
                      onChange={(e) => {
                        setFlagInput(e.target.value);
                        if (flagState.status !== "idle") {
                          setFlagState({ status: "idle", message: "" });
                        }
                      }}
                      placeholder={pt.flagPlaceholder}
                      autoComplete="off"
                      spellCheck="false"
                    />
                    <button
                      type="submit"
                      className="btn-primary flag-submit-btn"
                      disabled={flagState.status === "loading"}
                    >
                      {flagState.status === "loading"
                        ? pt.flagChecking
                        : pt.flagSubmit}
                    </button>
                  </form>

                  {flagState.status !== "idle" && (
                    <p
                      className={`flag-status-msg flag-status-${flagState.status}`}
                      role={isFlagOk ? "status" : "alert"}
                    >
                      {flagState.message}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
