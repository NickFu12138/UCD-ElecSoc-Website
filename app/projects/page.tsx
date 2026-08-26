import type { Metadata } from "next";
import { ArrowUpRight, Bot, Boxes, CircuitBoard } from "lucide-react";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Projects" };

const projects = [
  { title: "MakerLabs 2026", label: "Learning programme", description: "A beginner-friendly route into hobby electronics, practical equipment and making.", href: "https://ucdelecsoc.github.io/MakerLabs26/", icon: Boxes },
  { title: "Micromouse", label: "Autonomous robotics", description: "Build resources for sensing, motion control and solving a maze with a small autonomous robot.", href: "https://hackclub.ucdelecsoc.com/micromouse.html", icon: Bot },
  { title: "Your next build", label: "Open project slot", description: "This area will become the showcase for member projects, team notes, files and lessons learned.", href: "mailto:eleceng.society@ucd.ie", icon: CircuitBoard },
];

export default function ProjectsPage() {
  return (
    <>
      <PageIntro eyebrow="Projects" motif="elecsoc" title="Project Resource Hub." description="Ideas become much more interesting when they leave the notebook. Browse project notes, hardware choices, code and files so the next team can build on what came before." />
      <section className="section inner-section"><div className="shell project-grid">
        {projects.map((project, index) => { const Icon = project.icon; return (
          <a className="project-card" href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noreferrer" : undefined} key={project.title}>
            <div className="project-number">0{index + 1}</div><Icon size={30} /><p className="card-label">{project.label}</p><h2>{project.title}</h2><p>{project.description}</p><span>Open project <ArrowUpRight size={16} /></span>
          </a>
        ); })}
      </div></section>
    </>
  );
}
