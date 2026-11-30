import Link from "next/link";
import contactInfo from "../utils/contactInfo.js";

// End-of-article call to action. The contact link pre-fills the form subject
// with the post title so inbound messages show which article converted.
export default function BlogContactCTA({ title }) {
  const href = `/contact?subject=${encodeURIComponent(`Re: ${title}`)}`;

  return (
    <section
      aria-labelledby="blog-cta"
      className="card p-6 sm:p-8 border-[color:rgba(224,160,73,0.35)] bg-[color:rgba(224,160,73,0.06)]"
    >
      <p className="eyebrow mb-3">Work with me</p>
      <h2 id="blog-cta" className="font-display text-2xl sm:text-3xl text-[color:var(--ink)] mb-3">
        Building something like this?
      </h2>
      <p className="text-[16px] leading-7 text-[color:var(--ink-soft)] mb-6">
        I build AI-powered products with Next.js, Python and LLM APIs, from first prototype to
        production. If you need help with a project, a second opinion on your architecture, or a
        developer on your team, get in touch.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href={href} className="btn-amber inline-flex justify-center items-center px-6 py-3 text-sm">
          Get in touch
        </Link>
        <a
          href={contactInfo.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost inline-flex justify-center items-center px-6 py-3 text-sm"
        >
          Message on WhatsApp
        </a>
      </div>
    </section>
  );
}
