import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

type SocialIconName = "linktree" | "instagram" | "github" | "email";

function SocialIcon({ name }: { name: SocialIconName }) {
  return (
    <svg
      className={`social-icon social-icon-${name}`}
      viewBox="0 0 24 24"
      width="17"
      height="17"
      aria-hidden="true"
    >
      {name === "linktree" ? (
        <path
          fill="currentColor"
          d="m12 1.8 4.1 5.1h-2.5l4 4.8h-3l4.1 5.1h-4.8V22h-3.8v-5.2H5.3l4.1-5.1h-3l4-4.8H7.9L12 1.8Z"
        />
      ) : null}
      {name === "instagram" ? (
        <>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.4" cy="6.7" r="1.2" fill="currentColor" />
        </>
      ) : null}
      {name === "github" ? (
        <path
          fill="currentColor"
          d="M12 .8a11.3 11.3 0 0 0-3.6 22c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6A4.7 4.7 0 0 1 5.4 10c-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6 .5.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.5A11.3 11.3 0 0 0 12 .8Z"
        />
      ) : null}
      {name === "email" ? (
        <>
          <rect
            x="2.5"
            y="5"
            width="19"
            height="14"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="m4 7 8 6 8-6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </>
      ) : null}
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer resource-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link className="wordmark wordmark-light" href="/">
            <BrandMark />
            <span>
              <strong>UCD ElecSoc</strong>
              <small>Resource Hub</small>
            </span>
          </Link>
          <p>
            University College Dublin Electrical &amp; Electronic Society (UCD
            ElecSoc) is one of Ireland&apos;s largest engineering societies, with
            a 36-year history, over 500 active members, 70+ events each year,
            and an online community of 3,100+ students.
          </p>
        </div>

        <div className="footer-column footer-contact footer-socials">
          <p className="footer-label">Connect with ElecSoc</p>
          <a href="https://linktr.ee/elecsocUCD" target="_blank" rel="noreferrer">
            <SocialIcon name="linktree" /> linktr.ee/elecsocUCD
          </a>
          <a
            href="https://www.instagram.com/ucd.elecsoc/"
            target="_blank"
            rel="noreferrer"
          >
            <SocialIcon name="instagram" /> @ucd.elecsoc
          </a>
          <a href="https://github.com/UCDElecSoc" target="_blank" rel="noreferrer">
            <SocialIcon name="github" /> github.com/UCDElecSoc
          </a>
          <a href="mailto:eleceng.society@ucd.ie">
            <SocialIcon name="email" /> eleceng.society@ucd.ie
          </a>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>(c) {new Date().getFullYear()} UCD ElecSoc</span>
        <span>Resource Hub / v0.1</span>
      </div>
    </footer>
  );
}
