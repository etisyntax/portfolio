import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { projects, type Project } from "@/lib/projects";
import { wordpressSites } from "@/lib/wordpress";

const skills = [
  ["Frontend", "HTML, CSS, JavaScript, TypeScript, React, Next.js"],
  ["Styling", "Tailwind CSS"],
  ["Backend and database", "Supabase, PostgreSQL, Convex, Node.js, Express, MySQL"],
  ["Sign in", "Supabase Auth, Clerk"],
  ["Payments and email", "Paystack, n8n"],
  ["WordPress", "Elementor, WooCommerce, SEO and site audits"],
  ["Tools and hosting", "Git, GitHub, Vercel, cPanel"],
];

const layouts = ["feat", "wide", "half", "half", "wide flip"];

function Work({ p, layout }: { p: Project; layout: string }) {
  const page = `/work/${p.slug}`;
  return (
    <article className={layout}>
      <Link className="pic" href={page} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
        <span className="card">
          <Image
            src={p.cover}
            alt=""
            placeholder="blur"
            sizes={layout === "half" ? "(max-width: 820px) 100vw, 580px" : "(max-width: 820px) 100vw, 680px"}
          />
        </span>
      </Link>
      <div>
        <h3><Link href={page} target="_blank" rel="noopener">{p.name}<span className="sr"> (opens in a new tab)</span></Link></h3>
        <p className="tag">{p.tag}</p>
        <p className="mute">{p.intro}</p>
        <p className="built"><b>Built with</b> {p.built.join(", ")}</p>
        <div className="links">
          <Link href={page} target="_blank" rel="noopener">How I built {p.name}<span className="sr"> (opens in a new tab)</span></Link>
          <a href={p.live} target="_blank" rel="noopener">Visit site<span className="sr"> (opens in a new tab)</span></a>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="s" id="work">
        <div className="w">
          <h2>My work</h2>
          <div className="grid">
            {projects.map((p, i) => <Work key={p.slug} p={p} layout={layouts[i]} />)}
          </div>
          <div className="wp">
            <h2>WordPress sites</h2>
            <p className="mute">I also build WordPress sites for businesses.</p>
            <ul>
              {wordpressSites.map((s) => (
                <li key={s.name}>
                  <a className="pic" href={s.live} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                    <span className="card">
                      <Image src={s.image} alt="" placeholder="blur" sizes="(max-width: 820px) 100vw, 380px" />
                    </span>
                  </a>
                  <h3><a href={s.live} target="_blank" rel="noopener">{s.name}<span className="sr"> (opens in a new tab)</span></a></h3>
                  <p className="tag">{s.tag}</p>
                  <p className="mute">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="s band" id="about">
        <div className="w stack">
          <div className="two">
            <h2>About me</h2>
            <div className="txt">
              <p>
                I&apos;m a Computer Science student who likes turning an idea into a website people can use. It started
                with being curious about how websites are built. I learned HTML, CSS and JavaScript online, practised on
                my own, and then wanted to build things myself.
              </p>
              <p>
                Now I&apos;m in my final year, and I build complete websites, from the pages to the database. I want to
                work with other developers, on real projects, and keep getting better.
              </p>
            </div>
          </div>
          <div className="two">
            <h2>Experience &amp; Education</h2>
            <dl className="rows">
              <div>
                <dt>July 2026 to present</dt>
                <dd>
                  <b>Web Developer Intern, remote</b>
                  <span className="mute">WordPress sites for clients in the UK, Australia and Nigeria, plus SEO and site audits.</span>
                </dd>
              </div>
              <div>
                <dt>June to November 2026</dt>
                <dd>
                  <b>Industrial Training (SIWES), The Roothub</b>
                  <span className="mute">I trained in HTML, CSS, JavaScript and React.</span>
                </dd>
              </div>
              <div>
                <dt>Expected 2027</dt>
                <dd><b>B.Sc. Computer Science</b><span className="mute">Akwa Ibom State University, final year</span></dd>
              </div>
            </dl>
          </div>
          <div className="two">
            <h2>What I use</h2>
            <dl className="rows">
              {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="mute">{v}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
