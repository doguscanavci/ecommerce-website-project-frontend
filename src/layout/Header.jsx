import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Menu, User, Heart, Phone, Mail } from 'lucide-react';
import { FaInstagram, FaYoutube, FaFacebook, FaTwitter } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white font-['Montserrat']">

      {/* ======================== INFORMATION BAR - DESKTOP ======================== */}
      <div className="hidden md:flex bg-[#252B42] text-white justify-between items-center px-12 py-3">
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-1 text-sm"><Phone size={14} /> (225) 555-0118</div>
          <div className="flex items-center gap-1 text-sm"><Mail size={14} /> michelle.rivera@example.com</div>
        </div>
        <div className="text-sm font-bold">Follow Us and get a chance to win 80% off</div>
        <div className="flex gap-3 items-center">
          <span className="text-sm font-bold">Follow Us:</span>
          <FaInstagram size={14} />
          <FaYoutube size={14} />
          <FaFacebook size={14} />
          <FaTwitter size={14} />
        </div>
      </div>

      {/* ======================== NAVIGATION BAR ======================== */}
      <nav className="px-6 md:px-12 py-6 flex flex-col md:flex-row items-center md:justify-between">

        {/* ======================== Logo + Mobile Hamburger Menu ======================== */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link to="/">
            <h3 className="text-2xl font-bold text-[#252B42]">Bandage</h3>
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex md:hidden text-[#252B42]"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* ======================== Mobile - Dropdown Menu (on Hamburger click) ======================== */}
        {isMenuOpen && (
          <div className="flex md:hidden flex-col items-center gap-8 mt-8 w-full pb-8">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Home</Link>
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Shop</Link>
            <span className="text-[#737373] text-2xl font-medium cursor-pointer">About</span>
            <span className="text-[#737373] text-2xl font-medium cursor-pointer">Blog</span>
            <span className="text-[#737373] text-2xl font-medium cursor-pointer">Contact</span>
            <span className="text-[#737373] text-2xl font-medium cursor-pointer">Pages</span>

            {/* Login/Register */}
            <div className="flex items-center gap-2 text-[#23A6F0] font-medium text-3xl cursor-pointer">
              <User size={24} /> <span>Login / Register</span>
            </div>

            {/* Icons*/}
            <Search size={24} className="text-[#23A6F0] cursor-pointer" />
            <div className="flex items-center gap-1 text-[#23A6F0] cursor-pointer">
              <ShoppingCart size={24} /> <span className="text-sm">1</span>
            </div>
            <div className="flex items-center gap-1 text-[#23A6F0] cursor-pointer">
              <Heart size={24} /> <span className="text-sm">1</span>
            </div>
          </div>
        )}

        {/* ======================== Desktop Menu ======================== */}
        <ul className="hidden md:flex items-center gap-6 font-bold text-[#737373] text-sm">
          <li><Link to="/" className="hover:text-[#23A6F0]">Home</Link></li>
          <li><Link to="/shop" className="hover:text-[#23A6F0]">Shop ▼</Link></li>
          <li className="hover:text-[#23A6F0] cursor-pointer">About</li>
          <li className="hover:text-[#23A6F0] cursor-pointer">Blog</li>
          <li className="hover:text-[#23A6F0] cursor-pointer">Contact</li>
          <li className="hover:text-[#23A6F0] cursor-pointer">Pages</li>
        </ul>

        {/* ======================== Desktop - Right Icons (Login, Search, ShoppingCart, Favourite) ======================== */}
        <div className="hidden md:flex items-center gap-6 text-[#23A6F0] font-bold text-sm">
          <div className="flex items-center gap-2 cursor-pointer">
            <User size={16} /> <span>Login / Register</span>
          </div>
          <Search size={18} className="cursor-pointer" />
          <div className="flex items-center gap-1 cursor-pointer"><ShoppingCart size={18} /> 1</div>
          <div className="flex items-center gap-1 cursor-pointer"><Heart size={18} /> 1</div>
        </div>

      </nav>
    </header>
  );
};

export default Header;