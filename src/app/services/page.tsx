import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | CoffeeMaker Studios",
  description: "Brand identity, web design & development, digital marketing, and UX design services.",
};

const services = [
  {
    title: "Brand Identity",
    tagline: "Look the part. Own the space.",
    description:
      "A great brand is more than a logo — it's a complete visual language that communicates who you are. We build cohesive brand identities that resonate with your audience and stand the test of time.",
    items: ["Logo & wordmark design", "Color systems & typography", "Brand guidelines", "Brand strategy", "Stationery & collateral"],
  },
  {
    title: "Web Design & Development",
    tagline: "Fast, beautiful, built to convert.",
    description:
      "Your website is your most important marketing asset. We design and build high-performance websites and web applications using modern technologies — from marketing sites to complex web apps.",
    items: ["Custom website design", "Next.js & React development", "E-commerce solutions", "CMS integration", "Performance optimization"],
  },
  {
    title: "Digital Marketing",
    tagline: "Reach the right people at the right time.",
    description:
      "We help you grow your audience and turn visitors into customers through targeted, data-driven marketing strategies backed by compelling creative content.",
    items: ["SEO strategy & implementation", "Content marketing", "Social media strategy", "Email campaigns", "Paid advertising"],
  },
  {
    title: "UX / Product Design",
    tagline: "Intuitive experiences users love.",
    description:
      "Great products are built around users. We research, design, and test user experiences that reduce friction and drive engagement — from initial wireframes to polished prototypes.",
    items: ["User research & interviews", "Wireframing & prototyping", "UI design systems", "Usability testing", "Product strategy"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <p className="text-[#c8a97e] text-sm font-semibold uppercase tracking-widest mb-4">What We Do</p>
          <h1 className="text-4xl md:text-5xl font-bold max-w-2xl mb-6">
            Full-service creative for ambitious brands.
          </h1>
          <p className="text-stone-300 text-lg max-w-xl leading-relaxed">
            From first impression to final conversion — we provide the creative and technical firepower
            your brand needs to win.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        {services.map((s, i) => (
          <div
            key={s.title}
            className={`grid md:grid-cols-2 gap-12 items-start ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <p className="text-[#6f4e37] text-sm font-semibold uppercase tracking-widest mb-2">
                0{i + 1}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">{s.title}</h2>
              <p className="text-stone-500 italic mb-4">{s.tagline}</p>
              <p className="text-stone-600 leading-relaxed mb-6">{s.description}</p>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-stone-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6f4e37] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`bg-stone-100 rounded-2xl h-64 flex items-center justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
              <span className="text-5xl opacity-40 select-none">
                {["✦", "◈", "◉", "◆"][i]}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-stone-100">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-4">Not sure where to start?</h2>
          <p className="text-stone-600 mb-8 max-w-md mx-auto">
            We&apos;ll help you figure out exactly what you need. Reach out and let&apos;s talk.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-[#6f4e37] text-white font-semibold rounded-lg hover:bg-[#3d2b1f] transition-colors"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
