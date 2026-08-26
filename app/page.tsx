import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  Bot,
  Box,
  CircuitBoard,
  Code2,
  Download,
  FileText,
  FolderArchive,
  Gauge,
  HardDrive,
  Search,
  Wrench,
} from "lucide-react";
import { KnowledgeSearch } from "@/components/knowledge-search";

const resourceHubs = [
  {
    title: "MakerLabs 2026",
    status: "Current workshop",
    description:
      "Session notes, equipment guides and the starting path for hobby electronics.",
    href: "https://ucdelecsoc.github.io/MakerLabs26/",
    icon: Wrench,
    tone: "orange",
    items: ["Workshop index", "Tools and safety", "Component basics"],
  },
  {
    title: "Micromouse",
    status: "Project hub",
    description:
      "Build notes for sensing, motion control and autonomous maze solving.",
    href: "https://hackclub.ucdelecsoc.com/micromouse.html",
    icon: Bot,
    tone: "mint",
    items: ["Resource hub", "Code and hardware", "Workshop notes"],
  },
  {
    title: "Robotics Project",
    status: "Shared resources",
    description:
      "Reusable references for the projects and equipment used at weekly sessions.",
    href: "/projects",
    icon: CircuitBoard,
    tone: "dark",
    items: ["Project files", "Lab equipment", "Previous builds"],
  },
] as const;

const resourceTypes = [
  {
    title: "Workshop notes",
    description: "Step-by-step material from current and previous sessions.",
    href: "/learn#workshops",
    icon: FileText,
  },
  {
    title: "Components",
    description: "What a part does, how to connect it and where it is used.",
    href: "/learn",
    icon: Box,
  },
  {
    title: "Equipment",
    description: "Oscilloscopes, soldering stations, supplies and lab tools.",
    href: "/learn",
    icon: Gauge,
  },
  {
    title: "Code & firmware",
    description: "Starter code, examples and project repositories.",
    href: "/projects",
    icon: Code2,
  },
  {
    title: "Media & PDFs",
    description: "Slides, datasheets, diagrams and downloadable files.",
    href: "/archive",
    icon: HardDrive,
  },
  {
    title: "Past projects",
    description: "Build decisions and resources saved for the next team.",
    href: "/archive",
    icon: FolderArchive,
  },
] as const;

const latestResources = [
  {
    type: "Workshop",
    title: "MakerLabs 2026: start here",
    detail: "Learning track and session index",
    href: "https://ucdelecsoc.github.io/MakerLabs26/",
  },
  {
    type: "Project",
    title: "Micromouse resource hub",
    detail: "Build notes, hardware and code references",
    href: "https://hackclub.ucdelecsoc.com/micromouse.html",
  },
  {
    type: "Guide",
    title: "Equipment and lab tools",
    detail: "Oscilloscope, power supply and soldering references",
    href: "/learn",
  },
  {
    type: "Reference",
    title: "Components index",
    detail: "Sensors, motors, drivers and basic parts",
    href: "/learn",
  },
] as const;

export default function Home() {
  return (
    <div className="resource-home">
      <section className="resource-hero">
        <div className="resource-trace resource-trace-one" />
        <div className="resource-trace resource-trace-two" />
        <div className="shell resource-hero-grid">
          <div className="resource-hero-copy">
            <p className="eyebrow">ELECSOC / RESOURCE HUB</p>
            <h1>
              Your event,
              <br />
              <span>All the resources</span>
            </h1>
            <p>
              Already taking part in an ElecSoc activity? Find the notes, parts,
              equipment guides, code and files you need without searching
              through old chats.
            </p>
            <div className="resource-hero-actions">
              <a
                className="button button-orange"
                href="https://ucdelecsoc.github.io/MakerLabs26/"
                target="_blank"
                rel="noreferrer"
              >
                Open current event <ArrowUpRight size={16} />
              </a>
              <Link className="button button-outline-light" href="/learn">
                Browse all resources
              </Link>
            </div>
            <div className="resource-use-cases">
              <span><BookOpen size={15} /> Follow workshop notes</span>
              <span><Download size={15} /> Open project files</span>
              <span><Binary size={15} /> Check code and parts</span>
            </div>
          </div>

          <div className="resource-search-panel">
            <div className="resource-panel-heading">
              <span><Search size={14} /> SEARCH INDEX</span>
              <small>WORKSHOPS + WIKI + FILES</small>
            </div>
            <h2>What are you working on?</h2>
            <p>Search a component, tool or topic.</p>
            <KnowledgeSearch />
          </div>
        </div>
      </section>

      <section className="resource-utility" aria-label="Resource shortcuts">
        <div className="shell resource-utility-grid">
          <a
            className="resource-utility-primary"
            href="https://ucdelecsoc.github.io/MakerLabs26/"
            target="_blank"
            rel="noreferrer"
          >
            <Wrench size={19} />
            <span><small>NOW OPEN</small>MakerLabs 2026</span>
            <ArrowUpRight size={17} />
          </a>
          <Link href="/learn#workshops">
            <FileText size={19} />
            <span><small>SESSIONS</small>Workshop index</span>
            <ArrowRight size={17} />
          </Link>
          <Link href="/learn">
            <Box size={19} />
            <span><small>REFERENCE</small>Component finder</span>
            <ArrowRight size={17} />
          </Link>
          <Link href="/projects">
            <Code2 size={19} />
            <span><small>DOWNLOADS</small>Project files</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="section resource-section">
        <div className="shell">
          <div className="resource-section-heading">
            <div>
              <p className="eyebrow">ACTIVITY HUBS</p>
              <h2>Choose the session you joined.</h2>
            </div>
            <p>
              Each hub keeps the material for one activity together: notes,
              files, useful links and what to do next.
            </p>
          </div>

          <div className="hub-grid">
            {resourceHubs.map((hub) => {
              const Icon = hub.icon;
              const external = hub.href.startsWith("http");
              return (
                <a
                  className={`hub-card hub-card-${hub.tone}`}
                  href={hub.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  key={hub.title}
                >
                  <div className="hub-card-top">
                    <span className="hub-status">{hub.status}</span>
                    <span className="hub-icon"><Icon size={22} /></span>
                  </div>
                  <div>
                    <h3>{hub.title}</h3>
                    <p>{hub.description}</p>
                  </div>
                  <ul>
                    {hub.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <span className="hub-open">
                    Open hub {external ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section resource-section resource-type-section">
        <div className="shell">
          <div className="resource-section-heading">
            <div>
              <p className="eyebrow">BROWSE BY TYPE</p>
              <h2>Find a resource without knowing the event.</h2>
            </div>
          </div>
          <div className="resource-type-grid">
            {resourceTypes.map((resource) => {
              const Icon = resource.icon;
              return (
                <Link className="resource-type-card" href={resource.href} key={resource.title}>
                  <span className="resource-type-icon"><Icon size={22} /></span>
                  <div>
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                  </div>
                  <ArrowRight size={17} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section resource-section resource-latest-section">
        <div className="shell resource-latest-grid">
          <div>
            <div className="resource-section-heading resource-section-heading-compact">
              <div>
                <p className="eyebrow">QUICK ACCESS</p>
                <h2>Useful starting points.</h2>
              </div>
            </div>
            <div className="resource-list">
              {latestResources.map((resource) => {
                const external = resource.href.startsWith("http");
                return (
                  <a
                    href={resource.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    key={resource.title}
                  >
                    <span className="resource-list-type">{resource.type}</span>
                    <span>
                      <strong>{resource.title}</strong>
                      <small>{resource.detail}</small>
                    </span>
                    {external ? <ArrowUpRight size={17} /> : <ArrowRight size={17} />}
                  </a>
                );
              })}
            </div>
          </div>

          <aside className="resource-note">
            <span className="resource-note-label">DURING A WORKSHOP</span>
            <h3>Keep this page open.</h3>
            <ol>
              <li><span>01</span> Open your activity hub.</li>
              <li><span>02</span> Search unfamiliar parts or tools.</li>
              <li><span>03</span> Download files before you start building.</li>
            </ol>
          </aside>
        </div>
      </section>

      <section className="resource-help">
        <div className="shell resource-help-inner">
          <div>
            <p className="eyebrow">RESOURCE MISSING?</p>
            <h2>Tell us what you could not find.</h2>
          </div>
          <a className="button button-orange" href="mailto:eleceng.society@ucd.ie">
            Email the committee <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
