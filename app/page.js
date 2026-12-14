"use client";
import { Fragment, useState } from "react";
import Link from "next/link";
import {
  CERTS,
  CONTACT,
  EDUCATION,
  EXP,
  ME,
  PROJECTS,
  TOOL_STRIP,
  UI_COPY,
} from "../data/content";
import {
  ABOUT_CHAPTERS,
  FIGURES_GALLERY,
  PROJECT_MEDIA,
} from "../data/gallery";
import { useSite } from "../components/SiteProvider";
import LearnProgressTable from "../components/LearnProgressTable";
import {
  FlowingThreads,
  MediaTemplateFrame,
} from "../components/EditorialMedia";

function orgInitials(org) {
  if (org.includes("Sydecode")) return "SY";
  if (org.includes("XCODE")) return "XC";
  if (org.includes("Anon")) return "ACT";
  if (org.includes("BEM")) return "BEM";
  return "UPN";
}

export default function HomePage() {
  const { lang } = useSite();
  const t = UI_COPY[lang];

  const [emailCopied, setEmailCopied] = useState(false);
  const [openVolIdx, setOpenVolIdx] = useState(0);

  const workRoles = EXP.slice(0, 2);
  const communityRoles = EXP.slice(2);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <main id="main-content" tabIndex={-1}>
      {/* =========================================================
          1. HERO + FLOWING THREADS + MARQUEE STRIP (fathurwithyou.com/en)
         ========================================================= */}
      <section className="hero-editorial">
        <FlowingThreads variant="hero" />

        <div className="container hero-editorial-inner">
          <div className="hero-status-line">
            <span className="status-indicator">
              <span className="status-dot" aria-hidden="true" />
              <span>{t.hero.statusLabel}</span>
            </span>
            <span className="mono">·</span>
            <span className="mono">{ME.location}</span>
          </div>

          <h1 className="hero-fathur-title">{ME.shortName}.</h1>
          <p className="hero-fathur-role">{ME.roleLine[lang]}</p>
          <p className="hero-fathur-bio">{ME.bio[lang]}</p>

          <div className="pill-links-row" aria-label={t.contact.linksLabel}>
            {CONTACT.map((c) => (
              <a
                key={c.n}
                href={c.u}
                target={c.u.startsWith("http") ? "_blank" : undefined}
                rel={c.u.startsWith("http") ? "noopener noreferrer" : undefined}
                className="pill-link"
              >
                {c.n === "GitHub" ? "@tikodjati" : c.n === "Email" ? ME.email : c.n}
              </a>
            ))}
          </div>

          <div className="hero-actions" style={{ marginTop: "20px", marginBottom: 0 }}>
            <Link href="/learn" className="btn-primary">
              {t.hero.ctaLearn}
            </Link>
            <Link href="/playground" className="btn-secondary">
              {t.hero.ctaPlayground}
            </Link>
            <a href="#projects" className="btn-secondary">
              {t.hero.ctaProjects}
            </a>
          </div>
        </div>

        <div className="marquee-bar" aria-label={t.toolsLabel}>
          <div className="marquee-track">
            {[0, 1].map((loopIdx) => (
              <div
                key={loopIdx}
                className="marquee-group"
                aria-hidden={loopIdx === 1}
              >
                {TOOL_STRIP.map((tool) => (
                  <span key={`${loopIdx}-${tool}`} className="marquee-item">
                    <span className="marquee-dot" aria-hidden="true" />
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          2. ABOUT PHOTO ESSAY & QUOTE TEMPLATES
         ========================================================= */}
      <section id="about" className="band-white narrative-essay-section">
        <div className="container">
          <div className="essay-intro-header">
            <p className="section-eyebrow">{t.about.eyebrow}</p>
            <p className="essay-template-tag">{t.hero.templateHint}</p>
          </div>

          <div className="essay-stack">
            {ABOUT_CHAPTERS.map((chapter, cIdx) => (
              <Fragment key={chapter.id}>
                <div className="essay-chapter">
                  <div className="essay-measure">
                    <h2 className="essay-heading">{chapter.heading[lang]}</h2>
                    <p className="essay-lead-quote">{chapter.introQuote[lang]}</p>
                  </div>

                  {chapter.media.length === 2 &&
                  chapter.media[0].layout === "stagger-left" ? (
                    <div className="essay-stagger-pair">
                      <div className="essay-stagger-left">
                        <MediaTemplateFrame
                          src={chapter.media[0].src}
                          alt={chapter.media[0].alt[lang]}
                          aspect={chapter.media[0].aspect}
                          slotLabel={chapter.media[0].slotId}
                          suggestedFile={chapter.media[0].suggestedFile}
                          quote={chapter.media[0].quote[lang]}
                          description={chapter.media[0].description[lang]}
                        />
                      </div>

                      <div className="essay-measure">
                        <p className="essay-bridge-quote">
                          {chapter.media[0].quote[lang]}
                        </p>
                      </div>

                      <div className="essay-stagger-right">
                        <MediaTemplateFrame
                          src={chapter.media[1].src}
                          alt={chapter.media[1].alt[lang]}
                          aspect={chapter.media[1].aspect}
                          slotLabel={chapter.media[1].slotId}
                          suggestedFile={chapter.media[1].suggestedFile}
                          quote={chapter.media[1].quote[lang]}
                          description={chapter.media[1].description[lang]}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="essay-media-sequence">
                      {chapter.media.map((item) => (
                        <div
                          key={item.slotId}
                          className={
                            item.layout === "wide-overlay"
                              ? "essay-wide-wrap"
                              : "essay-centered-wrap"
                          }
                        >
                          <MediaTemplateFrame
                            src={item.src}
                            alt={item.alt[lang]}
                            aspect={item.aspect}
                            slotLabel={item.slotId}
                            suggestedFile={item.suggestedFile}
                            quote={item.quote[lang]}
                            description={item.description[lang]}
                            overlayMode={
                              item.layout === "wide-overlay" ? "wide" : null
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="essay-measure">
                    <p className="essay-closing-quote">
                      {chapter.closingQuote[lang]}
                    </p>
                  </div>
                </div>

                {cIdx < ABOUT_CHAPTERS.length - 1 && (
                  <div className="essay-measure">
                    <div className="essay-divider" aria-hidden="true" />
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. CREDENTIALS, TIMELINE & VERIFIED CERTIFICATIONS
         ========================================================= */}
      <section id="credentials" className="band-subtle credentials-band">
        <div className="container">
          <div className="section-label-row">
            <h2 className="meta-heading" style={{ marginBottom: 0 }}>
              {t.about.educationLabel}
            </h2>
          </div>

          <div className="credentials-hero-split">
            <div className="credentials-uni-col">
              <p className="credentials-uni-name">{EDUCATION.institution}</p>
            </div>
            <div className="credentials-meta-col">
              <p className="credentials-degree">{EDUCATION.degree[lang]}</p>
              <p className="credentials-meta-sub">{EDUCATION.period}</p>
              <p className="credentials-meta-sub">{EDUCATION.location}</p>
            </div>
          </div>

          <div className="academic-ruler" aria-hidden="true">
            <div className="ruler-now-line" style={{ left: "66.6%" }}>
              <span className="ruler-now-label">{t.about.timelineNow}</span>
            </div>
            <div className="ruler-axis" />
            {[
              { yr: "2024", left: "0%", count: 1 },
              { yr: "2025", left: "33.3%", count: 1 },
              { yr: "2026", left: "66.6%", count: 4 },
              { yr: "2027", left: "100%", count: 0 },
            ].map((tick) => (
              <div
                key={tick.yr}
                className="ruler-tick"
                style={{ left: tick.left }}
              >
                {tick.count > 0 && (
                  <div className="ruler-dots">
                    {Array.from({ length: tick.count }).map((_, dIdx) => (
                      <span key={dIdx} className="ruler-dot" />
                    ))}
                  </div>
                )}
                <span className="ruler-tick-mark" />
                <span className="ruler-tick-yr">{tick.yr}</span>
              </div>
            ))}
            <div
              className="ruler-degree-bar"
              style={{ left: "0%", width: "100%" }}
            >
              <div className="ruler-bar-line" />
              <p className="ruler-bar-label">{EDUCATION.degree[lang]}</p>
            </div>
          </div>

          <div className="certs-ledger">
            {[...CERTS].reverse().map((c) => (
              <div key={c.credentialId} className="cert-ledger-row">
                <span className="cert-ledger-year">{c.year}</span>
                <span className="cert-ledger-org">{c.org}</span>
                <span className="cert-ledger-name">{c.name}</span>
                <span className="cert-ledger-id">
                  {t.about.credentialIdLabel}: {c.credentialId}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. PUBLIC /LEARN PROGRESS & PLAYGROUND ENTRY
         ========================================================= */}
      <section id="learn-snapshot" className="band-white">
        <div className="container">
          <div className="learn-preview-header">
            <div>
              <p className="section-eyebrow">{t.learnPreview.eyebrow}</p>
              <h2 className="section-heading">{t.learnPreview.heading}</h2>
              <p className="section-lead">{t.learnPreview.subtitle}</p>
            </div>
            <div className="hero-actions" style={{ marginBottom: 0 }}>
              <Link href="/learn" className="btn-primary">
                {t.learnPreview.cta}
              </Link>
              <Link href="/playground" className="btn-secondary">
                {t.learnPreview.playgroundCta}
              </Link>
            </div>
          </div>

          <LearnProgressTable lang={lang} />
        </div>
      </section>

      {/* =========================================================
          5. WHAT I BUILT (Asymmetric Crop-Mark Project Showcase)
         ========================================================= */}
      <section id="projects" className="band-subtle">
        <div className="container">
          <header className="built-header">
            <p className="section-eyebrow">{t.projects.eyebrow}</p>
            <h2 className="section-heading">{t.projects.heading}</h2>
            <p className="section-lead">{t.projects.subtitle}</p>
          </header>

          <div className="built-asymmetric-grid">
            {PROJECTS.map((p, idx) => {
              const media = PROJECT_MEDIA[p.file];
              const slotClass =
                idx === 0
                  ? "built-slot-primary"
                  : idx === 1
                  ? "built-slot-offset"
                  : "built-slot-center";
              return (
                <article key={p.file} className={`built-item ${slotClass}`}>
                  <div className="crop-frame-wrap">
                    <span className="crop-mark tl" aria-hidden="true" />
                    <span className="crop-mark tr" aria-hidden="true" />
                    <span className="crop-mark bl" aria-hidden="true" />
                    <span className="crop-mark br" aria-hidden="true" />

                    <MediaTemplateFrame
                      src={media?.src}
                      alt={media?.alt[lang] || p.name}
                      aspect={media?.aspect || "4 / 3"}
                      slotLabel={`PROJECT 0${idx + 1}`}
                      suggestedFile={
                        media?.suggestedFile || `public/gallery/project-0${idx + 1}.webp`
                      }
                      quote={media?.placeholderTitle || p.file}
                      description={media?.placeholderNote[lang]}
                    />
                  </div>

                  <div className="built-meta">
                    <div className="built-title-row">
                      <h3 className="built-title">{p.name}</h3>
                      <span className="project-cat">{p.category}</span>
                    </div>
                    <p className="built-desc">{p.desc[lang]}</p>
                    <div className="built-foot">
                      <span className="built-tech">
                        {p.tech.join(" / ")}
                      </span>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <span>{t.projects.inspect}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. WORK RECORD TIMELINE + COMMUNITY ACCORDION
         ========================================================= */}
      <section id="experience" className="band-white">
        <div className="container">
          <header className="built-header">
            <p className="section-eyebrow">{t.experience.eyebrow}</p>
            <h2 className="section-heading">{t.experience.heading}</h2>
            <p className="section-lead">{t.experience.subtitle}</p>
          </header>

          <ol className="work-timeline">
            {workRoles.map((e, idx) => (
              <li key={`${e.role}-${e.org}`} className="work-timeline-row">
                {idx < workRoles.length - 1 && (
                  <span className="work-connector" aria-hidden="true" />
                )}
                <div className="work-logo-box" aria-hidden="true">
                  <span>{orgInitials(e.org)}</span>
                </div>
                <div className="work-role-main">
                  <div className="work-role-header">
                    <h3 className="work-role">{e.role}</h3>
                    {e.now && (
                      <span className="status-pill is-active">
                        {t.experience.currentBadge}
                      </span>
                    )}
                  </div>
                  <p className="work-org">{e.org}</p>
                </div>
                <div className="work-date-col">
                  <span>{e.time}</span>
                  <span>Indonesia</span>
                </div>
                <div className="work-body-col">
                  <ul className="work-bullets">
                    {e.pts[lang].map((pt, bIdx) => (
                      <li key={bIdx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div id="volunteering" className="pro-bono-wrap">
            <h3 className="section-subheading">{t.experience.proBonoHeading}</h3>
            <ul className="pro-bono-list">
              {communityRoles.map((item, idx) => {
                const isOpen = openVolIdx === idx;
                return (
                  <li key={`${item.role}-${item.org}`} className="pro-bono-item">
                    <button
                      type="button"
                      className="pro-bono-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`community-panel-${idx}`}
                      onClick={() =>
                        setOpenVolIdx((prev) => (prev === idx ? -1 : idx))
                      }
                    >
                      <span className="pro-bono-role">{item.role}</span>
                      <span className="pro-bono-dots" aria-hidden="true" />
                      <span className="pro-bono-meta">
                        <span className="pro-bono-org">{item.org}</span>
                        <span className="pro-bono-time">{item.time}</span>
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`community-panel-${idx}`}
                        className="pro-bono-body"
                      >
                        <ul className="work-bullets">
                          {item.pts[lang].map((pt, bIdx) => (
                            <li key={bIdx}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. FIGURES (2-Column Masonry Gallery + Quote/Desc Templates)
         ========================================================= */}
      <section id="figures" className="band-subtle">
        <div className="container">
          <header className="built-header">
            <p className="section-eyebrow">{t.figures.eyebrow}</p>
            <h2 className="section-heading">{t.figures.heading}</h2>
            <p className="section-lead">{t.figures.subtitle}</p>
          </header>

          <div className="figures-masonry">
            {FIGURES_GALLERY.map((fig) => (
              <figure key={fig.id} className="figure-card">
                <MediaTemplateFrame
                  src={fig.src}
                  alt={fig.alt[lang]}
                  aspect={fig.aspect}
                  slotLabel={fig.slotLabel}
                  suggestedFile={fig.suggestedFile}
                  quote={fig.quote[lang]}
                  description={fig.description[lang]}
                  overlayMode={fig.captionPosition}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          8. CONTACT WITH FLOWING THREADS & EMAIL COPY BUTTON
         ========================================================= */}
      <section id="contact" className="band-white contact-editorial">
        <FlowingThreads variant="contact" />

        <div className="container contact-editorial-inner">
          <div className="contact-layout">
            <p className="section-eyebrow">{t.contact.eyebrow}</p>
            <h2 className="section-heading">{t.contact.heading}</h2>

            <div className="contact-paragraphs">
              {t.contact.paragraphs.map((p, idx) => (
                <p key={idx} className="section-lead">
                  {p}
                </p>
              ))}
            </div>

            <div className="contact-email-wrap">
              <p className="contact-field-label">{t.contact.emailLabel}</p>
              <div className="contact-email-row">
                <a href={`mailto:${ME.email}`} className="contact-email">
                  {ME.email}
                </a>
                <button
                  type="button"
                  className="btn-secondary copy-email-btn"
                  onClick={copyEmail}
                >
                  {emailCopied ? t.contact.copied : t.contact.copy}
                </button>
              </div>
            </div>

            <div className="contact-links">
              <Link href="/learn" className="editorial-link">
                /learn
              </Link>
              <Link href="/playground" className="editorial-link">
                /playground
              </Link>
              {CONTACT.filter((c) => c.n !== "Email").map((c) => (
                <a
                  key={c.n}
                  href={c.u}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  {c.n}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
