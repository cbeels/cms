import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="text-white font-bold text-lg mb-2">
            CoffeeMaker<span className="text-[#c8a97e]"> Studios</span>
          </p>
          <p className="text-sm leading-relaxed">
            Crafting bold digital experiences that energize your brand.
          </p>
        </div>

        <div>
          <p className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">Navigation</p>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/about", label: "About" },
              { href: "/services", label: "Services" },
              { href: "/work", label: "Work" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-[#c8a97e] transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="mailto:hello@coffeemakerstudios.com" className="hover:text-[#c8a97e] transition-colors">
                hello@coffeemakerstudios.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
          <p>&copy; {new Date().getFullYear()} CoffeeMaker Studios. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
