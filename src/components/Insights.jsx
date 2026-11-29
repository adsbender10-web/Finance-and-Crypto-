import { useState } from "react";
import { posts } from "../data";

const categories = ["All", "Market Update", "Analysis", "Guides"];

export default function Insights() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const shown = posts
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="section" id="insights">
      <div className="row-between">
        <div>
          <h2>Insights & Market Updates</h2>
          <p className="sub">News, analysis and ideas from the world of crypto and finance.</p>
        </div>
        <input className="search" placeholder="Search articles..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="tabs">
        {categories.map((c) => (
          <button key={c} className={category === c ? "tab on" : "tab"} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>

      <div className="three-cols mt">
        {shown.map((p) => (
          <article key={p.title} className="card post">
            <div className="post-img" style={{ background: p.gradient }} />
            <div className="pad">
              <span className="badge">{p.category}</span>
              <h3>{p.title}</h3>
              <small>{p.date}</small>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && <p className="empty">No articles match your search.</p>}
    </section>
  );
}
