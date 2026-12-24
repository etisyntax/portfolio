import Link from "next/link";

export default function NotFound() {
  return (
    <div className="top lost">
      <div className="w">
        <h1>Page not found</h1>
        <p className="l">This page doesn&apos;t exist. My projects are on the home page.</p>
        <div className="act"><Link className="btn" href="/#work">See my work</Link></div>
      </div>
    </div>
  );
}
