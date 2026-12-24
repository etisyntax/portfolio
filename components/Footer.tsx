import { site } from "@/lib/site";

export function Footer() {
  const main = site.whatsapp
    ? { href: `https://wa.me/${site.whatsapp}`, label: "Message me on WhatsApp" }
    : site.email
      ? { href: `mailto:${site.email}`, label: "Email me" }
      : { href: site.github, label: "Find me on GitHub" };

  return (
    <footer className="end" id="contact">
      <div className="w">
        <h2>Let&apos;s work together</h2>
        <p className="l mute">
          Have a role on your team, or a project in mind? I&apos;d like to hear about it.
        </p>
        <div className="act">
          <a className="btn" href={main.href}>{main.label}</a>
          {site.cv && <a className="btn alt" href={site.cv} download>Download my CV</a>}
        </div>
        <ul>
          {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
          {main.href !== site.github && <li><a href={site.github}>GitHub</a></li>}
          {site.linkedin && <li><a href={site.linkedin}>LinkedIn</a></li>}
        </ul>
        <p className="copy mute">© 2026 {site.name}</p>
      </div>
    </footer>
  );
}
