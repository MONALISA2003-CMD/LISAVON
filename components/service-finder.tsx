"use client";

import { useState } from "react";
import Link from "next/link";

const goals = [
  { label: "Reduce manual work", title: "AI & Workflow Automation", slug: "ai-automation", reason: "Start with a repeatable task such as receiving inquiries, preparing replies and routing them for review.", bring: "One example of the task and the tools your team uses." },
  { label: "Find answers in documents", title: "RAG & Knowledge Systems", slug: "rag-assistants", reason: "Give staff a way to ask questions about approved documents and check the source of each answer.", bring: "A small set of documents and common staff questions." },
  { label: "Build a website", title: "Web Development", slug: "web-development", reason: "Plan a site around what visitors need to find and the action they should take next.", bring: "Your services, target customers and any existing website." },
  { label: "Build a mobile app", title: "Mobile App Development", slug: "mobile-apps", reason: "Map the tasks people need to complete on their phones and plan the first release.", bring: "Your audience, key tasks and preferred launch platforms." },
  { label: "Connect business tools", title: "API Development & Integration", slug: "api-development", reason: "Identify which systems need to share records and how to handle failed updates.", bring: "The names of your tools and an example of the data they share." },
  { label: "Get found in search", title: "Search Engine Optimization", slug: "seo", reason: "Review how customers search and whether your pages answer their questions.", bring: "Your website address and the services you want to be found for." },
  { label: "Reach customers on social", title: "Social Media Marketing", slug: "social-media", reason: "Choose channels and content around the people you want to reach.", bring: "Your current accounts, audience and available content." },
  { label: "Plan paid campaigns", title: "Search & Paid Advertising", slug: "paid-search", reason: "Connect campaign targeting, landing pages and inquiry tracking before spending.", bring: "Your offer, target location and approximate campaign budget." }
];

export function ServiceFinder() {
  const [selected, setSelected] = useState<number | null>(null);
  const goal = selected === null ? null : goals[selected];
  return <section className="service-finder" aria-labelledby="finder-title">
    <div><p className="eyebrow">Project planner</p><h2 id="finder-title">What are you working on?</h2>
      <p>Choose a goal for a suggested starting point and what to prepare for a conversation.</p></div>
    <div className="finder-options" aria-label="Project goals">
      {goals.map((item, i) => <button type="button" key={item.slug} aria-pressed={selected === i} onClick={() => setSelected(i)}>{item.label}</button>)}
    </div>
    <div className="finder-result" aria-live="polite">
      {goal ? <><p className="eyebrow">Suggested starting point</p><h3>{goal.title}</h3><p>{goal.reason}</p>
        <p><strong>What to bring</strong><br />{goal.bring}</p>
        <div className="actions"><Link className="button" href={"/contact?service=" + goal.slug}>Discuss this project</Link>
          <Link className="text-link" href={"/services/" + goal.slug}>Read about the service ↗</Link></div></>
        : <p>Select a goal to see a recommendation here.</p>}
    </div>
  </section>;
}
