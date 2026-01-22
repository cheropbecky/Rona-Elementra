import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search, User, Heart } from 'lucide-react';

const NavIcon = ({ icon: Icon, label, count, badgeColor }) => (
  <button className="group flex items-center p-2 rounded-full hover:bg-linear-to-br hover:from-[#8B5FBF] hover:to-[#FF6B8B] transition-all duration-300 ease-in-out hover:shadow-lg">
    <div className="relative">
      <Icon className="w-7 h-7 text-[#8B5FBF] group-hover:text-white transition-colors duration-300" strokeWidth={2} />
      {count !== undefined && (
        <span className={`absolute -top-1 -right-1 w-4 h-4 text-white text-[10px] rounded-full flex items-center justify-center ${badgeColor} border border-white`}>
          {count}
        </span>
      )}
    </div>
    <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 opacity-0 group-hover:opacity-100 whitespace-nowrap text-white font-bold text-sm transition-all duration-500 ease-in-out">
      {label}
    </span>
  </button>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/products' },
    { name: 'Services', path: '/#services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#F0EBFF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-linear-to-br from-[#8B5FBF] to-[#FF6B8B] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">RE</span>
              </div>
              <div className="absolute inset-0 bg-linear-to-br from-[#8B5FBF] to-[#FF6B8B] rounded-lg blur-md opacity-30 group-hover:opacity-50 transition-opacity"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-[#2D3047] tracking-wide">
                Rona Elementra
              </span>
              <span className="text-xs font-medium text-[#8B5FBF] tracking-widest">
                HAUTE COUTURE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-5 py-2.5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 ${isActive(link.path)
                  ? 'text-[#8B5FBF]'
                  : 'text-black'
                  } hover:bg-linear-to-br hover:from-[#8B5FBF] hover:to-[#FF6B8B] hover:text-white hover:shadow-lg`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-2">
            <NavIcon icon={Search} label="Search" />
            <NavIcon icon={User} label="My Profile" />
            <NavIcon icon={Heart} label="Like" count={2} badgeColor="bg-[#FF6B8B]" />
            <NavIcon icon={ShoppingBag} label="Shop Now" count={cartCount} badgeColor="bg-[#8B5FBF]" />
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[#F8F5FF] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-[#2D3047]" />
            ) : (
              <Menu className="w-6 h-6 text-[#2D3047]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-[#F0EBFF] animate-fadeIn">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-3 rounded-lg transition-all ${isActive(link.path)
                    ? 'bg-[#F8F5FF] text-[#8B5FBF] font-semibold'
                    : 'text-[#5D5A7D] hover:bg-[#F8F5FF]'
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center justify-center space-x-6 pt-4">
                <button className="p-3 hover:bg-[#F8F5FF] rounded-full">
                  <Search className="w-5 h-5 text-[#5D5A7D]" />
                </button>
                <button className="p-3 hover:bg-[#F8F5FF] rounded-full">
                  <User className="w-5 h-5 text-[#5D5A7D]" />
                </button>
                <button className="p-3 hover:bg-[#F8F5FF] rounded-full relative">
                  <Heart className="w-5 h-5 text-[#5D5A7D]" />
                  <span className="absolute top-2 right-2 w-4 h-4 bg-[#FF6B8B] text-white text-[10px] rounded-full flex items-center justify-center">
                    2
                  </span>
                </button>
                <button className="p-3 hover:bg-[#F8F5FF] rounded-full relative">
                  <ShoppingBag className="w-5 h-5 text-[#5D5A7D]" />
                  <span className="absolute top-2 right-2 w-4 h-4 bg-[#8B5FBF] text-white text-[10px] rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;