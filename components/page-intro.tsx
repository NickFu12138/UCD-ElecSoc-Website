import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  motif?: "elecsoc";
};

export function PageIntro({ eyebrow, title, description, children, motif }: PageIntroProps) {
  return (
    <section className={motif === "elecsoc" ? "inner-hero inner-hero-logo" : "inner-hero"}>
      {motif === "elecsoc" ? (
        <svg
          className="inner-hero-logo-motif"
          viewBox="0 0 200 200"
          aria-hidden="true"
        >
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="5">
            <circle cx="100" cy="100" r="92" />
            <path d="M11 53h30m25 0h123" />
            <path d="M11 77h39m27 0h53m27 0h32" />
            <path d="M11 101h132m25 0h21" />
            <path d="M85 189v-66h104" />
            <path d="M109 189v-30" />
            <circle cx="52" cy="53" r="11" />
            <circle cx="63" cy="77" r="11" />
            <circle cx="143" cy="77" r="11" />
            <circle cx="156" cy="101" r="11" />
            <circle cx="180" cy="101" r="10" />
            <circle cx="109" cy="148" r="11" />
          </g>
          <g className="motif-nodes" fill="currentColor">
            <circle cx="52" cy="53" r="8" />
            <circle cx="63" cy="77" r="8" />
            <circle cx="143" cy="77" r="8" />
            <circle cx="156" cy="101" r="8" />
            <circle cx="109" cy="148" r="8" />
          </g>
        </svg>
      ) : null}
      <div className="shell inner-hero-grid">
        <div>
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <div className="inner-hero-copy">
          <p>{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
