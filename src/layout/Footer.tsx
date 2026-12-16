import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white">

      {/* ======================== LOGO & SOCIAL MEDIA ======================== */}
      <div className="bg-white py-6">
        <div className="container mx-auto px-6 md:px-32">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center pb-6 md:border-b md:border-[#E6E6E6] gap-4">
            <h3 className="text-2xl font-bold text-[#252B42]">Bandage</h3>
            <div className="flex gap-4 text-[#23A6F0] text-xl">
              <FaFacebook className="cursor-pointer" />
              <FaInstagram className="cursor-pointer" />
              <FaTwitter className="cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      {/* ======================== LINK COLUMNS & SUBSCRIBE ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_1fr_1.5fr] gap-8">

          {/* Company Info */}
          <div className="flex flex-col gap-5">
            <h5 className="text-[#252B42] font-bold text-base">Company Info</h5>
            <div className="font-semibold flex flex-col gap-3 text-[#737373] text-sm">
              <Link to="/about">About Us</Link>
              <Link to="/team">Carrier</Link>
              <Link to="/team">We are hiring</Link>
              <Link to="/blog">Blog</Link>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-5">
            <h5 className="text-[#252B42] font-bold text-base">Legal</h5>
            <div className="font-semibold flex flex-col gap-3 text-[#737373] text-sm">
              <Link to="/about">About Us</Link>
              <Link to="/team">Carrier</Link>
              <Link to="/team">We are hiring</Link>
              <Link to="/blog">Blog</Link>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-col gap-5">
            <h5 className="text-[#252B42] font-bold text-base">Features</h5>
            <div className="font-semibold flex flex-col gap-3 text-[#737373] text-sm">
              <a href="#">Business Marketing</a>
              <a href="#">User Analytic</a>
              <a href="#">Live Chat</a>
              <a href="#">Unlimited Support</a>
            </div>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-5">
            <h5 className="text-[#252B42] font-bold text-base">Resources</h5>
            <div className="font-semibold flex flex-col gap-3 text-[#737373] text-sm">
              <a href="#">IOS & Android</a>
              <a href="#">Watch a Demo</a>
              <a href="#">Customers</a>
              <a href="#">API</a>
            </div>
          </div>

          {/* Get In Touch - Email Subscribe */}
          <div className="flex flex-col gap-5">
            <h5 className="text-[#252B42] font-bold text-base">Get In Touch</h5>
            <div className="flex flex-col gap-4">
              <div className="flex shadow-sm">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="bg-[#F9F9F9] font-semibold border border-[#E6E6E6] rounded-l-[5px] px-4 py-3 text-sm w-full outline-none focus:border-[#23A6F0]"
                />
                <button className="bg-[#23A6F0] text-white px-4 py-3 rounded-r-[5px] text-sm hover:bg-[#1a8cd1] transition-all">
                  Subscribe
                </button>
              </div>
              <p className="text-[#737373] font-semibold text-xs leading-tight">
                Lore imp sum dolor Amit
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ======================== COPYRIGHT ======================== */}
      <div className="bg-[#FAFAFA] py-6">
        <div className="container mx-auto px-6 md:px-32 text-center md:text-left">
          <p className="text-[#737373] font-bold text-sm">
            Made With Love By Finland All Right Reserved
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;