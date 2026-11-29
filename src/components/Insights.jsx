import { useState } from "react";
import { R, SearchBox, useToast } from "../ui";
import { postTabs } from "../data";
import { insightImg1, insightImg2, insightImg3 } from "../lib";

const POSTS = [
  { c: "Market Update", t: "Bitcoin Hits New Monthly High: What's Next?", d: "Nov 27, 2026", m: 5, img: insightImg1 },
  { c: "Analysis", t: "Top 5 Altcoins to Watch This Month", d: "Nov 25, 2026", m: 6, img: insightImg2 },
  { c: "Guides", t: "A Beginner's Guide to Crypto Investing", d: "Nov 22, 2026", m: 7, img: insightImg3 },
];

export default function Insights() {
  const toast = useToast();
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const v = q.trim().toLowerCase();
  const ok = (p) => (cat === "all" || p.c === cat) && (!v || `${p.c} ${p.t} ${p.d} ${p.m} min read`.toLowerCase().includes(v));
  const count = POSTS.filter(ok).length;

  return (
    <section className="sec" id="insights" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <R className="head">
          <div><h2>Insights &amp; Market Updates</h2><p>News, analysis and ideas from the world of crypto and finance.</p></div>
          <SearchBox placeholder="Search articles..." value={q} onChange={setQ} />
        </R>
        <R className="ptabs">
          {postTabs.map(([k, label]) => (
            <button key={k} className={"ptab" + (cat === k ? " on" : "")} onClick={() => setCat(k)}>{label}</button>
          ))}
        </R>
        <div className="posts">
          {POSTS.map((p) => (
            <R as="article" key={p.t} className={"card post" + (ok(p) ? "" : " hide")} onClick={() => toast("Full article coming soon")}>
              <div className="im">
                <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" dangerouslySetInnerHTML={{ __html: p.img }} />
              </div>
              <div className="bd">
                <span className="cat">{p.c}</span>
                <h3>{p.t}</h3>
                <div className="meta">{p.d} &nbsp;•&nbsp; {p.m} min read</div>
              </div>
            </R>
          ))}
        </div>
        {count === 0 && <div className="empty">No articles match your search.</div>}
      </div>
    </section>
  );
}
