import { useState } from "react";
import { learnItems } from "../data";

export default function Learn() {
  const [search, setSearch] = useState("");
  const items = learnItems.filter((i) => i.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="section" id="learn">
      <div className="row-between">
        <div>
          <h2>Learn Crypto & Finance</h2>
          <p className="sub">Guides, tutorials and insights to help you trade smarter.</p>
        </div>
        <input className="search" placeholder="Search guides..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="two-cols">
        <div className="card pad feature-card">
          <span className="badge">Beginner</span>
          <h3 className="title">Getting Started with Crypto</h3>
          <p>A simple guide to create an account, buy your first crypto and stay safe.</p>
          <a href="#insights" className="btn btn-outline">Read Guide →</a>
        </div>

        <div className="stack">
          {items.map((i) => (
            <a key={i.title} href="#insights" className="card pad learn-item">
              <b>{i.title}</b>
              <small>{i.info}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
