import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  // Common hover style for links
  const linkStyle = "text-white/80 transition-all duration-300 hover:text-[#D8B4FE] hover:translate-x-1 inline-block";

  return (
    <footer className="bg-linear-to-br from-[#663399] to-[#B33D60] text-white reveal reveal-up">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="reveal reveal-up" style={{ transitionDelay: '50ms' }}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[#8B5FBF] font-bold text-lg">RE</span>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">Rona Elementra</h3>
                <p className="text-sm text-white/90">Haute Couture</p>
              </div>
            </div>
            <p className="text-white/95 text-sm leading-relaxed">
              Where artistry meets precision in every stitch. Crafting luxury fashion tailored exclusively for you.
            </p>
          </div>

          {/* Quick Links */}
          <div className="reveal reveal-up" style={{ transitionDelay: '100ms' }}>
            <h4 className="font-bold font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className={linkStyle}>Home</Link></li>
              <li><Link to="/products" className={linkStyle}>Collection</Link></li>
              <li><Link to="/#services" className={linkStyle}>Services</Link></li>
              <li><Link to="/contact" className={linkStyle}>Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="reveal reveal-up" style={{ transitionDelay: '150ms' }}>
            <h4 className="font-bold font-serif text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><span className={linkStyle + " cursor-pointer"}>Bespoke Tailoring</span></li>
              <li><span className={linkStyle + " cursor-pointer"}>Design Consultation</span></li>
              <li><span className={linkStyle + " cursor-pointer"}>Alterations & Fittings</span></li>
              <li><span className={linkStyle + " cursor-pointer"}>Bridal Services</span></li>
            </ul>
          </div>

          {/* Newsletter & Socials */}
          <div className="reveal reveal-up" style={{ transitionDelay: '200ms' }}>
            <h4 className="font-bold font-serif text-lg mb-6">Stay Updated</h4>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D8B4FE]"
              />
              <button
                type="submit"
                className="w-full bg-white text-[#8B5FBF] py-3 rounded-lg font-semibold hover:bg-[#D8B4FE] hover:text-white transition-all duration-300 shadow-lg"
              >
                Subscribe
              </button>
            </form>

            <div className="flex gap-4 mt-8">
              {[
                { Icon: Instagram, href: "#" },
                { Icon: Facebook, href: "#" },
                { Icon: Twitter, href: "#" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8B5FBF] hover:scale-110 transition-all duration-300"
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-white/75 text-sm">
          <p>© {new Date().getFullYear()} Rona Elementra. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#D8B4FE] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D8B4FE] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;