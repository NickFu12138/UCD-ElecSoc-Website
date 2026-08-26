import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CirclePlay,
  Repeat2,
} from "lucide-react";
import { KnowledgeSearch } from "@/components/knowledge-search";
import { PageIntro } from "@/components/page-intro";
import { activities, knowledgeTopics } from "@/lib/site-data";

export const metadata: Metadata = { title: "Resources & workshops" };

export default function LearnPage() {
  return (
    <>
      <PageIntro
        eyebrow="Resources & workshops"
        motif="elecsoc"
        title="Build, learn and find what you need."
        description="Search practical electronics references and open the materials for ElecSoc workshops from one shared hub."
      >
        <a className="button button-orange" href="#workshops">
          Browse workshops <ArrowRight size={16} />
        </a>
      </PageIntro>

      <section className="section inner-section">
        <div className="shell learn-layout">
          <div>
            <p className="eyebrow">Start with a question</p>
            <h2 className="compact-heading">What do you want to understand?</h2>
            <KnowledgeSearch />
          </div>
          <aside className="learn-aside">
            <p className="eyebrow eyebrow-light">Inside this hub</p>
            <h3>One useful answer, backed by real material.</h3>
            <p>
              Each guide can combine ElecSoc notes, a component summary and a
              carefully selected video explanation.
            </p>
            <div className="aside-feature">
              <BookOpenCheck size={20} />
              <span>
                <strong>Workshop notes</strong>
                <small>Materials kept with the website</small>
              </span>
            </div>
            <div className="aside-feature">
              <CirclePlay size={20} />
              <span>
                <strong>Video references</strong>
                <small>Useful explanations beside each topic</small>
              </span>
            </div>
          </aside>
        </div>

        <div className="shell topic-card-grid">
          {knowledgeTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <article className="topic-card" key={topic.title}>
                <Icon size={24} />
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <span>
                  Browse resources <ArrowRight size={15} />
                </span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section merged-workshops" id="workshops">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Workshop programme</p>
              <h2>Resources for every session.</h2>
            </div>
            <p>
              Find the recurring ElecSoc activities, then open the notes,
              components and project material you need for the session.
            </p>
          </div>

          <div className="activity-grid">
            {activities.map((activity) => {
              const Icon = activity.icon;
              return (
                <article
                  className={`activity-card tone-${activity.tone}`}
                  key={activity.title}
                >
                  <div className="activity-topline">
                    <Repeat2 size={18} />
                    <span className="activity-icon">
                      <Icon size={22} />
                    </span>
                  </div>
                  <div>
                    <p className="card-label">Recurring programme</p>
                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </div>
                  <span className="muted-link">
                    <CalendarDays size={15} /> Dates announced during term
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
