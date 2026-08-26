import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <section className="not-found"><div><p className="eyebrow eyebrow-light">404 / OPEN CIRCUIT</p><h1>This connection goes nowhere.</h1><p>The page may have moved, but the rest of the ElecSoc hub is still powered up.</p><Link className="button button-mint" href="/"><ArrowLeft size={16} /> Back home</Link></div></section>;
}
