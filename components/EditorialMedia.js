"use client";

export function FlowingThreads({ variant = "hero" }) {
  const paths =
    variant === "contact"
      ? [
          "M -40 120 C 260 155, 580 185, 1320 265",
          "M -20 180 C 310 215, 680 250, 1320 330",
          "M 180 230 C 480 270, 820 315, 1320 375",
          "M 340 285 C 620 325, 920 355, 1320 395",
          "M 520 340 C 780 355, 1040 350, 1320 335",
        ]
      : [
          "M -40 175 C 280 205, 620 190, 1320 140",
          "M -40 215 C 320 245, 700 225, 1320 175",
          "M -40 255 C 360 280, 760 260, 1320 215",
          "M -40 295 C 400 310, 840 290, 1320 255",
          "M -40 335 C 460 340, 900 315, 1320 295",
        ];

  return (
    <div className="flowing-threads-wrap" aria-hidden="true">
      <svg
        className="flowing-threads-svg"
        viewBox="0 0 1280 420"
        preserveAspectRatio="xMidYMid slice"
      >
        {paths.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={0.9 + (idx % 3) * 0.14}
            strokeLinecap="round"
            opacity={0.12 + idx * 0.025}
          />
        ))}
      </svg>
    </div>
  );
}

export function MediaTemplateFrame({
  src,
  alt,
  aspect = "16 / 10",
  slotLabel,
  suggestedFile,
  quote,
  description,
  overlayMode = null,
}) {
  const hasRealPhoto = typeof src === "string" && src.trim().length > 0;

  return (
    <div
      className={`editorial-frame ${
        hasRealPhoto ? "has-photo" : "is-template"
      } ${overlayMode === "wide" ? "is-wide-overlay" : ""}`}
      style={{ aspectRatio: aspect }}
    >
      {hasRealPhoto ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="editorial-frame-img"
        />
      ) : (
        <div
          className={`editorial-template-canvas ${
            overlayMode === "top"
              ? "has-top-scrim"
              : overlayMode === "bottom"
              ? "has-bottom-scrim"
              : ""
          }`}
        >
          <div className="template-top-meta">
            <span className="template-slot-id">{slotLabel}</span>
            <span className="template-aspect-chip">{aspect}</span>
          </div>

          {!overlayMode && (
            <div className="template-center-copy">
              {quote && <p className="template-quote-preview">{quote}</p>}
              {description && (
                <p className="template-desc-preview">{description}</p>
              )}
            </div>
          )}

          {overlayMode !== "bottom" && (
            <div className="template-file-foot" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <code>{suggestedFile}</code>
              {overlayMode === "top" && (
                <span className="template-slot-id">
                  {slotLabel} · {aspect}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {overlayMode === "bottom" && !hasRealPhoto && (
        <span className="template-corner-file" aria-hidden="true">
          <code>{suggestedFile}</code>
        </span>
      )}

      {overlayMode === "wide" && (
        <>
          <div className="scrim-left" aria-hidden="true" />
          <div className="wide-overlay-content">
            {quote && <p className="wide-overlay-quote">{quote}</p>}
            {!hasRealPhoto && description && (
              <p className="wide-overlay-sub">{description}</p>
            )}
          </div>
        </>
      )}

      {overlayMode === "bottom" && (
        <figcaption className="fig-scrim fig-scrim-bottom">
          <span className="fig-scrim-bg-bottom" aria-hidden="true" />
          <div className="fig-caption-inner">
            {quote && <p className="fig-quote">{quote}</p>}
            {description && <p className="fig-desc">{description}</p>}
          </div>
        </figcaption>
      )}

      {overlayMode === "top" && (
        <figcaption className="fig-scrim fig-scrim-top">
          <span className="fig-scrim-bg-top" aria-hidden="true" />
          <div className="fig-caption-inner">
            {quote && <p className="fig-quote">{quote}</p>}
            {description && <p className="fig-desc">{description}</p>}
          </div>
        </figcaption>
      )}
    </div>
  );
}
