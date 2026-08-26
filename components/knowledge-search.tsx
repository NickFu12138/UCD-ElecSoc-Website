"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { knowledgeTopics } from "@/lib/site-data";

export function KnowledgeSearch() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalizedQuery) return knowledgeTopics.slice(0, 4);
    return knowledgeTopics.filter((topic) =>
      [topic.title, topic.description, ...topic.keywords]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  return (
    <div className="search-module">
      <label className="search-field">
        <Search size={20} />
        <span className="sr-only">Search the knowledge hub</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “oscilloscope”, “motor” or “PCB”…"
        />
        {query ? (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
            <X size={17} />
          </button>
        ) : null}
      </label>

      <div className="topic-results" aria-live="polite">
        {results.length ? (
          results.map((topic) => {
            const Icon = topic.icon;
            return (
              <Link href="/learn" className="topic-result" key={topic.title}>
                <span className="topic-icon">
                  <Icon size={20} />
                </span>
                <span>
                  <strong>{topic.title}</strong>
                  <small>{topic.description}</small>
                </span>
                <ArrowRight size={17} />
              </Link>
            );
          })
        ) : (
          <div className="empty-result">
            <strong>No guide matches that yet.</strong>
            <span>The future AI assistant will help search across all ElecSoc materials.</span>
          </div>
        )}
      </div>
    </div>
  );
}
