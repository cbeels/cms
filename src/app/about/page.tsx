import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | CoffeeMaker Studios",
  description: "Learn about CoffeeMaker Studios — who we are, what drives us, and the team behind the work.",
};

const team = [
  { name: "Alex Rivera", role: "Founder & Creative Director" },
  { name: "Jamie Chen", role: "Head of Technology" },
  { name: "Morgan Lee", role: "Lead Designer" },
  { name: "Taylor Brooks", role: "Strategy & Marketing" },
];

const values = [
  {
    title: "Bold Over Safe",
    description: "We believe great work requires the courage to go beyond the expected.",
  },
  {
    title: "Quality in Every Pixel",
    description: "Craft matters. We obsess over the details others overlook.",
  },
  {
    title: "Partnership, Not Vendor",
    description: "We invest in your success as if it were our own.",
  },
  {
    title: "Transparency Always",
    description: "Clear communication, honest feedback, no surprises.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <p className="text-[#c8a97e] text-sm font-semibold uppercase tracking-widest mb-4">About Us</p>
          <h1 className="text-4xl md:text-5xl font-bold max-w-2xl mb-6">
            We exist to make great work with great people.
          </h1>
          <p className="text-stone-300 text-lg max-w-2xl leading-relaxed">
            CoffeeMaker Studios was founded on a simple belief: the best digital experiences are born at the
            intersection of bold creativity and technical excellence. We&apos;re a team of designers, developers,
            and strategists who love what we do.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#6f4e37] text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
            <h2 className="text-3xl font-bold text-stone-900 mb-4">Brewed from passion.</h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              CoffeeMaker Studios started in a small apartment with two laptops, a whiteboard, and an
              unreasonable amount of coffee. Our founders believed that small and medium businesses deserved
              the same caliber of creative work as the Fortune 500 — they just needed a studio that understood
              their world.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Today we&apos;re a growing team of creative professionals delivering brand, web, and marketing
              work that drives real results. The coffee is still unreasonable.
            </p>
          </div>
          <div className="bg-stone-100 rounded-2xl h-72 flex items-center justify-center">
            <span className="text-6xl">☕</span>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-stone-50">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-[#6f4e37] text-sm font-semibold uppercase tracking-widest mb-2">How We Work</p>
            <h2 className="text-3xl font-bold text-stone-900">Our values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-6 rounded-xl border border-stone-200">
                <h3 className="font-bold text-stone-900 mb-2">{v.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-[#6f4e37] text-sm font-semibold uppercase tracking-widest mb-2">The Team</p>
          <h2 className="text-3xl font-bold text-stone-900">People behind the work</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="w-20 h-20 rounded-full bg-stone-200 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl text-stone-400">
                  {member.name.charAt(0)}
                </span>
              </div>
              <p className="font-bold text-stone-900">{member.name}</p>
              <p className="text-sm text-stone-500 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#6f4e37]">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Let&apos;s work together.</h2>
          <p className="text-stone-200 mb-8">We&apos;re always looking for interesting projects and great people.</p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-white text-[#6f4e37] font-semibold rounded-lg hover:bg-stone-100 transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
