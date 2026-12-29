import Link from "next/link";
import { experience, site, stack, work } from "@/lib/data";
import { getAllPosts } from "@/lib/posts";
import PostList from "@/components/PostList";

export default function Home() {
  const latest = getAllPosts().slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-main">
          <p className="kicker mono">Backend engineer · Lagos, Nigeria</p>
          <h1>
            <span className="first">Victor</span> <em>Adepoju</em>
          </h1>
          <p className="lede">
            I build the quiet, load-bearing parts of financial systems: payments,
            verification, and the migrations that mustn’t break anything.
          </p>
          <p className="cta">
            <a className="btn" href="#work">
              See selected work
            </a>
            <Link className="arrow-link" href="/writing/">
              Read the writing <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>

        <aside className="receipt" aria-label="Summary">
          <div className="stamp" aria-hidden="true">
            Verified
          </div>
          <p className="receipt-head mono">Record no. 0001</p>
          <dl className="mono">
            <div><dt>Name</dt><dd>Victor Adepoju</dd></div>
            <div><dt>Role</dt><dd>Backend engineer</dd></div>
            <div><dt>Based</dt><dd>Lagos, Nigeria</dd></div>
            <div><dt>Years</dt><dd>5</dd></div>
            <div><dt>Focus</dt><dd>Payments, KYC/KYB, data migration, AI in production</dd></div>
            <div><dt>Now</dt><dd>Leading engineering at Cooperify</dd></div>
          </dl>
          <p className="receipt-foot mono">— end of record —</p>
        </aside>
      </section>

      <section className="block about" id="about">
        <h2 className="label"><span className="mono">§ 00</span> Notes</h2>
        <div className="prose">
          <p>
            Five years across fintech and enterprise platforms, mostly in payments,
            identity verification and data migration. I owned business
            onboarding, including the rails that brought millions of businesses
            onto the platform. I like problems where
            correctness matters more than novelty, and where the old system has to
            keep running while the new one is being built.
          </p>
        </div>
      </section>

      <section className="block" id="work">
        <h2 className="label"><span className="mono">§ 01</span> Selected work</h2>
        <ol className="ledger">
          {work.map((w, i) => (
            <li key={w.title}>
              <span className="no mono">{String(i + 1).padStart(2, "0")}</span>
              <div className="entry">
                <h3>
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noopener noreferrer">
                      {w.title}
                    </a>
                  ) : (
                    w.title
                  )}
                </h3>
                <p>{w.body}</p>
                <p className="tags mono">{w.tags}</p>
              </div>
              <div className="metric">
                <strong>{w.metric}</strong>
                <span className="mono">
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noopener noreferrer">
                      {w.metricLabel}
                    </a>
                  ) : (
                    w.metricLabel
                  )}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="block" id="experience">
        <h2 className="label"><span className="mono">§ 02</span> Experience</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.when}>
              <span className="when mono">{e.when}</span>
              <div>
                <h3>{e.role}</h3>
                <p className="where">{e.where}</p>
                <p>{e.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="block" id="stack">
        <h2 className="label"><span className="mono">§ 03</span> Toolbox</h2>
        <dl className="stack mono">
          {stack.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="block" id="writing">
        <h2 className="label"><span className="mono">§ 04</span> Writing</h2>
        <div>
          {latest.length > 0 ? (
            <PostList posts={latest} />
          ) : (
            <p className="muted">The first piece is on its way.</p>
          )}
          <p className="more">
            <Link className="arrow-link" href="/writing/">
              All writing <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="block contact" id="contact">
        <h2 className="label"><span className="mono">§ 05</span> Contact</h2>
        <div>
          <p className="big">
            If you’re building something where reliability matters, I’d like to hear
            about it.
          </p>
          <p className="contact-links">
            <a className="btn" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="arrow-link" href={site.linkedin} target="_blank" rel="me noopener noreferrer">
              LinkedIn <span aria-hidden="true">→</span>
            </a>
            {site.github && (
              <a className="arrow-link" href={site.github} target="_blank" rel="me noopener noreferrer">
                GitHub <span aria-hidden="true">→</span>
              </a>
            )}
            <a className="arrow-link" href={site.medium} target="_blank" rel="me noopener noreferrer">
              Medium <span aria-hidden="true">→</span>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
