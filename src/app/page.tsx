import Link from "next/link";

const services = [
  {
    icon: "✦",
    title: "Brand Identity",
    description: "Logos, color systems, and brand guidelines that make you unforgettable.",
  },
  {
    icon: "◈",
    title: "Web Design & Dev",
    description: "Fast, beautiful websites and apps built to convert and scale.",
  },
  {
    icon: "◉",
    title: "Digital Marketing",
    description: "Strategy, content, and campaigns that grow your audience.",
  },
  {
    icon: "◆",
    title: "UX / Product Design",
    description: "Intuitive interfaces and experiences your users will love.",
  },
];

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "8+", label: "Years in Business" },
  { value: "40+", label: "Happy Clients" },
  { value: "12", label: "Industry Awards" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-stone-950 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #6f4e37 0%, transparent 50%), radial-gradient(circle at 80% 20%, #c8a97e 0%, transparent 40%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40">
          <p className="text-[#c8a97e] text-sm font-semibold uppercase tracking-widest mb-4">
            Digital Creative Agency
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl mb-6">
            We craft digital experiences that{" "}
            <span className="text-[#c8a97e]">energize</span> your brand.
          </h1>
          <p className="text-stone-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
            CoffeeMaker Studios is a full-service creative agency helping ambitious
            businesses build brands worth remembering.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/work"
              className="inline-flex justify-center items-center px-6 py-3 bg-[#6f4e37] text-white font-semibold rounded-lg hover:bg-[#3d2b1f] transition-colors"
            >
              See Our Work
            </Link>
            <Link
              href="/contact"
              className="inline-flex justify-center items-center px-6 py-3 border border-stone-600 text-white font-semibold rounded-lg hover:border-[#c8a97e] hover:text-[#c8a97e] transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#6f4e37]">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-white">{s.value}</p>
              <p className="text-sm text-stone-200 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-[#6f4e37] text-sm font-semibold uppercase tracking-widest mb-2">What We Do</p>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900">Services built for growth</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="p-6 rounded-xl border border-stone-200 hover:border-[#6f4e37] hover:shadow-md transition-all"
            >
              <span className="text-2xl text-[#6f4e37] mb-4 block">{s.icon}</span>
              <h3 className="font-bold text-stone-900 mb-2">{s.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center text-[#6f4e37] font-semibold hover:underline"
          >
            View all services &rarr;
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-100">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Ready to brew something great?
          </h2>
          <p className="text-stone-600 text-lg mb-8 max-w-xl mx-auto">
            Let&apos;s talk about your project. We&apos;d love to learn about your goals and show you how we can help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-[#6f4e37] text-white font-semibold rounded-lg hover:bg-[#3d2b1f] transition-colors text-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
