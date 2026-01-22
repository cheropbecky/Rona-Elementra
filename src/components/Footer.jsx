import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-linear-to-br from-[#663399] to-[#B33D60] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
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
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-white/95 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white/95 hover:text-white transition-colors">
                  Collection
                </Link>
              </li>
              <li>
                <Link to="/#services" className="text-white/95 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/95 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-white/95 hover:text-white transition-colors cursor-pointer">
                  Bespoke Tailoring
                </span>
              </li>
              <li>
                <span className="text-white/95 hover:text-white transition-colors cursor-pointer">
                  Design Consultation
                </span>
              </li>
              <li>
                <span className="text-white/95 hover:text-white transition-colors cursor-pointer">
                  Alterations & Fittings
                </span>
              </li>
              <li>
                <span className="text-white/95 hover:text-white transition-colors cursor-pointer">
                  Bridal Services
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6">Stay Updated</h4>
            <p className="text-white/95 text-sm mb-4">
              Subscribe for exclusive previews and style insights.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] focus:border-transparent"
              />
              <button
                type="submit"
                className="w-full bg-white text-[#8B5FBF] py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors shadow-lg"
              >
                Subscribe
              </button>
            </form>

            {/* Social Media */}
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#8B5FBF] transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#8B5FBF] transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#8B5FBF] transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/75 text-sm">
            © {new Date().getFullYear()} Rona Elementra. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-white/75 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/75 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/75 hover:text-white text-sm transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;