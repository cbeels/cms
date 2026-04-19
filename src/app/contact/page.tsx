import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | CoffeeMaker Studios",
  description: "Get in touch with CoffeeMaker Studios. We'd love to hear about your project.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <p className="text-[#c8a97e] text-sm font-semibold uppercase tracking-widest mb-4">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold max-w-xl mb-6">
            Let&apos;s brew something together.
          </h1>
          <p className="text-stone-300 text-lg max-w-md leading-relaxed">
            Tell us about your project and we&apos;ll be in touch within one business day.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact form */}
          <div>
            <h2 className="text-2xl font-bold text-stone-900 mb-6">Send us a message</h2>
            <form className="space-y-5" action="mailto:hello@coffeemakerstudios.com" method="post" encType="text/plain">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="first" className="block text-sm font-medium text-stone-700 mb-1">
                    First name
                  </label>
                  <input
                    id="first"
                    name="first"
                    type="text"
                    required
                    className="w-full px-4 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6f4e37] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="last" className="block text-sm font-medium text-stone-700 mb-1">
                    Last name
                  </label>
                  <input
                    id="last"
                    name="last"
                    type="text"
                    required
                    className="w-full px-4 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6f4e37] text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6f4e37] text-sm"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-stone-700 mb-1">
                  Company <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="w-full px-4 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6f4e37] text-sm"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-stone-700 mb-1">
                  What are you looking for?
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6f4e37] text-sm bg-white"
                >
                  <option value="">Select a service...</option>
                  <option>Brand Identity</option>
                  <option>Web Design & Development</option>
                  <option>Digital Marketing</option>
                  <option>UX / Product Design</option>
                  <option>Multiple Services</option>
                  <option>Not Sure Yet</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6f4e37] text-sm resize-none"
                  placeholder="What are you building? What challenges are you facing?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#6f4e37] text-white font-semibold rounded-lg hover:bg-[#3d2b1f] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">Other ways to reach us</h2>
              <p className="text-stone-600 leading-relaxed">
                We&apos;re a small, responsive team. You&apos;ll hear back from a real human — usually the same day.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center shrink-0">
                  <span className="text-[#6f4e37]">✉</span>
                </div>
                <div>
                  <p className="font-semibold text-stone-900 text-sm">Email</p>
                  <a
                    href="mailto:hello@coffeemakerstudios.com"
                    className="text-sm text-[#6f4e37] hover:underline"
                  >
                    hello@coffeemakerstudios.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center shrink-0">
                  <span className="text-[#6f4e37]">◷</span>
                </div>
                <div>
                  <p className="font-semibold text-stone-900 text-sm">Response Time</p>
                  <p className="text-sm text-stone-500">Within 1 business day</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center shrink-0">
                  <span className="text-[#6f4e37]">◌</span>
                </div>
                <div>
                  <p className="font-semibold text-stone-900 text-sm">Working Hours</p>
                  <p className="text-sm text-stone-500">Monday–Friday, 9am–6pm ET</p>
                </div>
              </div>
            </div>

            <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
              <p className="font-semibold text-stone-900 mb-2">New project?</p>
              <p className="text-sm text-stone-500 leading-relaxed">
                For new project inquiries, include as much detail as possible about your timeline,
                budget range, and goals. It helps us come prepared with the right ideas.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
