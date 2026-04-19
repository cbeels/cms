import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Work | CoffeeMaker Studios",
  description: "Selected projects from CoffeeMaker Studios — brand, web, and digital work.",
};

const projects = [
  {
    title: "Ember Coffee Co.",
    category: "Brand Identity + Web",
    description:
      "Complete brand overhaul and e-commerce site for a specialty coffee roaster. Increased online sales 140% in 6 months.",
    tags: ["Branding", "E-commerce", "Next.js"],
    accent: "bg-amber-100",
  },
  {
    title: "Northgate Capital",
    category: "Web Design & Development",
    description:
      "Modern marketing site for a boutique investment firm. Designed to convert high-net-worth prospects.",
    tags: ["Web Design", "Development", "SEO"],
    accent: "bg-stone-100",
  },
  {
    title: "Luma Wellness",
    category: "Brand Identity + UX",
    description:
      "Brand identity and mobile app UX for a wellness startup. From seed funding pitch to product launch.",
    tags: ["Branding", "UX Design", "Mobile"],
    accent: "bg-emerald-50",
  },
  {
    title: "Riviera Hospitality",
    category: "Digital Marketing",
    description:
      "Full-funnel digital marketing strategy for a boutique hotel group. Reduced CPA by 35% within 90 days.",
    tags: ["SEO", "Paid Ads", "Content"],
    accent: "bg-sky-50",
  },
  {
    title: "Stride Athletics",
    category: "Brand Identity + Web",
    description:
      "Bold rebrand and performance website for an independent athletics brand entering a competitive market.",
    tags: ["Branding", "Web Design", "Strategy"],
    accent: "bg-red-50",
  },
  {
    title: "Forge Studio",
    category: "Web Development",
    description:
      "Custom portfolio and client portal for a leading architecture firm. Headless CMS with bespoke admin tools.",
    tags: ["Development", "CMS", "Portal"],
    accent: "bg-purple-50",
  },
];

export default function WorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <p className="text-[#c8a97e] text-sm font-semibold uppercase tracking-widest mb-4">Our Work</p>
          <h1 className="text-4xl md:text-5xl font-bold max-w-2xl mb-6">
            Projects we&apos;re proud of.
          </h1>
          <p className="text-stone-300 text-lg max-w-xl leading-relaxed">
            A selection of recent brand, web, and marketing work across industries.
          </p>
        </div>
      </section>

      {/* Projects grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className={`${p.accent} h-48 flex items-center justify-center`}>
                <span className="text-4xl opacity-30 select-none font-bold text-stone-700">
                  {p.title.charAt(0)}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs text-[#6f4e37] font-semibold uppercase tracking-wide mb-1">
                  {p.category}
                </p>
                <h3 className="font-bold text-stone-900 text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-stone-100 text-stone-600 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#6f4e37]">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Your project could be next.</h2>
          <p className="text-stone-200 mb-8">Let&apos;s build something worth talking about.</p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-white text-[#6f4e37] font-semibold rounded-lg hover:bg-stone-100 transition-colors"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
