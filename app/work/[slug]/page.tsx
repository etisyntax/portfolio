import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Letters } from "@/components/Letters";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.intro,
    openGraph: { title: `${p.name} | Eti`, description: p.intro, images: [p.main.src.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const previous = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <article>
      <div className="top">
        <div className="sun" aria-hidden="true" />
        <div className="w">
          <Link className="back" href="/#work">All projects</Link>
          <Letters text={p.name} step={0.05} />
          <p className="tag">{p.tag}</p>
          <p className="l">{p.intro}</p>
          <div className="act">
            <a className="btn" href={p.live} target="_blank" rel="noopener">Visit {p.name}<span className="sr"> (opens in a new tab)</span></a>
            <a className="btn alt" href={p.code} target="_blank" rel="noopener">See the code<span className="sr"> (opens in a new tab)</span></a>
          </div>
          <figure className="main">
            <div className="shot">
              <Image src={p.main.src} alt={`${p.name} screenshot`} sizes="(max-width: 1240px) 100vw, 1176px" placeholder="blur" preload />
            </div>
            <figcaption className="mute">{p.main.caption}</figcaption>
          </figure>
        </div>
      </div>
      <div className="w stack case">
        <section className="two">
          <h2>Overview</h2>
          <div className="txt">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
        </section>
        <section className="two">
          <h2>Why I built it</h2>
          <div className="txt"><p>{p.why}</p></div>
        </section>
        <section className="two">
          <h2>What it does</h2>
          <Rows rows={p.features} />
        </section>
        <section>
          <h2>A closer look</h2>
          {p.shotsNote && <p className="mute note">{p.shotsNote}</p>}
          <div className="shots">
            {p.shots.map((s) => (
              <figure key={s.name}>
                <a className={s.phone ? "shot phone" : "shot"} href={s.src.src} aria-label={`Open the ${s.name} picture full size`}>
                  <Image src={s.src} alt="" sizes={p.shots.length % 2 ? "(max-width: 1240px) 100vw, 1176px" : "(max-width: 820px) 100vw, 570px"} placeholder="blur" />
                </a>
                <figcaption><b>{s.name}</b> <span className="mute">{s.caption}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="two">
          <h2>How it&apos;s built</h2>
          <Rows rows={p.tech} />
        </section>
        <section className="two">
          <h2>The hard parts</h2>
          <div className="hard">
            {p.hard.map(([title, text]) => <div key={title}><h3>{title}</h3><p className="mute">{text}</p></div>)}
          </div>
        </section>
        <section className="two">
          <h2>What I learned</h2>
          <ul className="does">{p.learned.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section className="two">
          <h2>Details</h2>
          <Rows rows={p.details} />
        </section>
        <nav className="next" aria-label="More projects">
          <Link href={`/work/${previous.slug}`}><span className="mute">Previous</span><b>{previous.name}</b></Link>
          <Link href={`/work/${next.slug}`}><span className="mute">Next</span><b>{next.name}</b></Link>
        </nav>
      </div>
    </article>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="rows">
      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="mute">{v}</dd></div>)}
    </dl>
  );
}
