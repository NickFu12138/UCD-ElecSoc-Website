import type { Metadata } from "next";
import { ArrowUpRight, Database, FileText, Image as ImageIcon } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { archiveItems } from "@/lib/site-data";

export const metadata: Metadata = { title: "Archive" };

export default function ArchivePage() {
  return (
    <>
      <PageIntro eyebrow="Society archive" motif="elecsoc" title="Every committee adds a chapter." description="The archive is designed to keep workshop notes, photos, project files and outcomes discoverable long after an event ends." />
      <section className="section inner-section"><div className="shell archive-page-grid">
        <div className="archive-page-list">
          {archiveItems.map((item) => <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} key={item.title}><span>{item.context}</span><div><h2>{item.title}</h2><p>{item.description}</p></div><ArrowUpRight size={18} /></a>)}
        </div>
        <aside className="archive-plan"><p className="eyebrow eyebrow-light">Supabase phase</p><h3>A structured archive, not a folder dump.</h3><p>Each event will connect its year, team, materials and media while files remain searchable.</p><ul><li><Database size={18} /> Event metadata</li><li><FileText size={18} /> PDFs and presentations</li><li><ImageIcon size={18} /> Photos and project media</li></ul></aside>
      </div></section>
    </>
  );
}
