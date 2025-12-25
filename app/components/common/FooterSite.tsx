import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

export function FooterSite() {
  return (
    <footer className="bg-gray-50 text-gray-700 pt-10 pb-3 border-t border-gray-300 px-6 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-[#f16543] w-10 h-10 rounded-full flex items-center justify-center font-bold text-white">
              RK
            </div>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            Crafting modern, user-focused web experiences with clean code,
            thoughtful design, and scalable frontend solutions for real-world
            applications.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-gray-900">Navigation</h4>
          <ul className="space-y-3 text-sm">
            {["About", "Services", "Porject", "Contact"].map((link) => (
              <li
                key={link}
                className="flex items-center gap-2 text-gray-600 hover:text-[#f16543] transition"
              >
                <ChevronRight size={14} className="text-[#f16543]" />
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-gray-900">Contact</h4>
          <ul className="space-y-4 text-sm text-gray-600">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-[#f16543]" />
              +918839029696
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-[#f16543]" />
              rajneesh1997gupta@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-[#f16543]" />
              Seoni Madhya Pradesh India
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-gray-900">
            Get the latest updates
          </h4>
          <p className="text-gray-600 text-sm mb-4">
            Stay informed with updates on new projects, design insights, and the
            latest trends in web development and UI design.
          </p>

          <div className="relative mb-6">
            <input
              type="email"
              placeholder="Your email"
              className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-[#f16543]"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#f16543] hover:opacity-70 transition">
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <div
                key={i}
                className="p-2 rounded-full cursor-pointer  border-1 border-[#f16543]
                 hover:bg-[#f16543]/5 hover:scale-110
                 transition-transform duration-200"
              >
                <Icon size={18} className="text-[#f16543]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-6xl mx-auto pt-4 border-t border-gray-300 flex flex-col md:flex-row justify-center items-center gap-4 text-gray-500 text-sm">
        <p>© 2024 My Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
}
