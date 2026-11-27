import type { CSSProperties } from "react";

const BAR = (width: string) => ({ width }) as CSSProperties;

function Lines({ widths, className = "" }: { widths: string[]; className?: string }) {
  return (
    <div className={`sk-lines ${className}`}>
      {widths.map((width, index) => (
        <span key={index} className="sk sk-line" style={BAR(width)} />
      ))}
    </div>
  );
}

export function PortfolioSkeleton() {
  return (
    <div className="lc-skeleton" aria-hidden="true">
      <aside className="sk-side">
        <div className="sk-side-top">
          <span className="sk sk-avatar" />
          <div className="sk-side-id">
            <span className="sk sk-name" />
            <span className="sk sk-role" />
          </div>
        </div>
        <Lines widths={["92%", "74%"]} className="sk-bio" />
        <div className="sk-socials">
          <span className="sk sk-social" />
          <span className="sk sk-social" />
        </div>
        <span className="sk sk-signature" />
        <span className="sk sk-rule" />
        <div className="sk-details">
          <span className="sk sk-detail" />
          <span className="sk sk-detail sk-detail-short" />
        </div>
        <div className="sk-panel">
          <Lines widths={["58%"]} />
          <div className="sk-books">
            <span className="sk sk-book" />
            <span className="sk sk-book" />
            <span className="sk sk-book" />
            <span className="sk sk-book" />
          </div>
        </div>
        <div className="sk-panel">
          <Lines widths={["42%"]} />
          <div className="sk-heat">
            {Array.from({ length: 84 }, (_, index) => (
              <span key={index} className="sk sk-cell" />
            ))}
          </div>
        </div>
        <div className="sk-side-foot">
          <span className="sk sk-button" />
          <span className="sk sk-square" />
          <span className="sk sk-dashboard" />
        </div>
      </aside>

      <main className="sk-main">
        <div className="sk-nav">
          <span className="sk sk-mark" />
          <div className="sk-nav-links">
            <span className="sk sk-navlink" />
            <span className="sk sk-navlink" />
            <span className="sk sk-navlink" />
            <span className="sk sk-navlink" />
            <span className="sk sk-navlink" />
          </div>
          <span className="sk sk-theme" />
          <span className="sk sk-navbtn" />
        </div>

        <div className="sk-col">
          <div className="sk-hero">
            <span className="sk sk-art" />
            <span className="sk sk-h1" />
            <Lines widths={["86%", "68%"]} className="sk-tagline" />
            <span className="sk sk-cta" />
          </div>
          <div className="sk-section">
            <span className="sk sk-h2 sk-w-30" />
            <Lines widths={["96%", "88%", "72%"]} />
          </div>
          <div className="sk-section">
            <span className="sk sk-h2 sk-w-40" />
            <div className="sk-role">
              <Lines widths={["52%", "22%"]} className="sk-role-head" />
              <Lines widths={["94%", "80%"]} />
            </div>
            <div className="sk-role">
              <Lines widths={["46%", "20%"]} className="sk-role-head" />
              <Lines widths={["90%", "70%"]} />
            </div>
            <div className="sk-role">
              <Lines widths={["55%", "24%"]} className="sk-role-head" />
              <Lines widths={["92%", "78%"]} />
            </div>
          </div>
          <div className="sk-section">
            <span className="sk sk-h2 sk-w-25" />
            <Lines widths={["80%", "64%", "88%", "58%"]} />
          </div>
        </div>
      </main>
    </div>
  );
}
