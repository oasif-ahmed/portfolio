import { ViewTransition, type CSSProperties } from "react";
import { PortfolioSkeleton } from "./components/portfolio-skeleton";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

function Digit({ speed, dim = false }: { speed: string; dim?: boolean }) {
  return (
    <span className={`lc-digit${dim ? " lc-digit--dim" : ""}`} style={{ "--lc-speed": speed } as CSSProperties}>
      <span className="lc-strip" aria-hidden="true">
        {DIGITS.map((digit, index) => (
          <span key={index}>{digit}</span>
        ))}
      </span>
    </span>
  );
}

export default function Loading() {
  return (
    <ViewTransition exit="lc-exit" default="none">
      <div className="lc-overlay" role="status" aria-label="Loading portfolio">
        <div className="lc-stack">
          <span className="lc-label">Loading</span>
          <div className="lc-clock">
            <Digit speed="60s" dim />
            <Digit speed="6s" />
            <Digit speed="0.6s" />
          </div>
          <span className="lc-track" aria-hidden="true" />
        </div>
        <PortfolioSkeleton />
      </div>
    </ViewTransition>
  );
}
