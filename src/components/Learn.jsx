import { useState } from "react";
import { Icon } from "./Icons";
import { R, SearchBox } from "../ui";
import { lessons } from "../data";
import { learnArtSvg } from "../lib";

export default function Learn() {
  const [q, setQ] = useState("");
  const v = q.trim().toLowerCase();
  return (
    <section className="sec" id="learn">
      <div className="wrap">
        <R className="head">
          <div><h2>Learn Crypto &amp; Finance</h2><p>Guides, tutorials and insights to help you trade and invest smarter.</p></div>
          <SearchBox placeholder="Search articles, guides..." value={q} onChange={setQ} />
        </R>
        <R className="lgrid">
          <div className="card lfeat">
            <span className="badge">Beginner</span>
            <h3>Getting Started with Crypto</h3>
            <p>A simple guide to create an account, buy your first crypto and stay safe.</p>
            <a href="#insights" className="btn btn-orline">Read Guide <Icon name="arrow" style={{ width: 16, height: 16 }} /></a>
            <svg className="lart" viewBox="0 0 330 330" aria-hidden="true" dangerouslySetInnerHTML={{ __html: learnArtSvg }} />
          </div>
          <div className="llist">
            {lessons
              .filter((l) => !v || `${l.title} ${l.level} ${l.mins} min read`.toLowerCase().includes(v))
              .map((l) => (
                <a key={l.title} href="#insights" className="card litem">
                  <i><Icon name={l.icon} /></i>
                  <div><b>{l.title}</b><small>{l.level} &nbsp;•&nbsp; {l.mins} min read</small></div>
                </a>
              ))}
          </div>
        </R>
      </div>
    </section>
  );
}
