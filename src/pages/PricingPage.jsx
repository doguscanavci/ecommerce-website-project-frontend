import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHooli, FaLyft, FaStripe, FaAws, FaRedditAlien, FaLeaf, FaTwitter, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Search, ShoppingCart, Menu, ChevronRight, Check } from 'lucide-react';

const pricingPlans = {
  monthly: [
    {
      name: 'FREE',
      description: 'Organize across all apps by hand',
      price: 0,
      features: [
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: '1GB Cloud storage', included: false },
        { text: 'Email and community support', included: false },
      ],
      highlighted: false,
    },
    {
      name: 'STANDARD',
      description: 'Organize across all apps by hand',
      price: 9.99,
      features: [
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: '1GB Cloud storage', included: false },
        { text: 'Email and community support', included: false },
      ],
      highlighted: true,
    },
    {
      name: 'PREMIUM',
      description: 'Organize across all apps by hand',
      price: 19.99,
      features: [
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: '1GB Cloud storage', included: false },
        { text: 'Email and community support', included: false },
      ],
      highlighted: false,
    },
  ],
  yearly: [
    {
      name: 'FREE',
      description: 'Organize across all apps by hand',
      price: 0,
      features: [
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: '1GB Cloud storage', included: false },
        { text: 'Email and community support', included: false },
      ],
      highlighted: false,
    },
    {
      name: 'STANDARD',
      description: 'Organize across all apps by hand',
      price: 99.99,
      features: [
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: '1GB Cloud storage', included: true },
        { text: 'Email and community support', included: false },
      ],
      highlighted: true,
    },
    {
      name: 'PREMIUM',
      description: 'Organize across all apps by hand',
      price: 199.99,
      features: [
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: 'Unlimited product updates', included: true },
        { text: '1GB Cloud storage', included: true },
        { text: 'Email and community support', included: true },
      ],
      highlighted: false,
    },
  ],
};

const faqs = [
  {
    title: 'the quick fox jumps over the lazy dog',
    content: 'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. REdistribution://Alfredo sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  },
  {
    title: 'the quick fox jumps over the lazy dog',
    content: 'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RERIBUTION://Alfredo sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  },
  {
    title: 'the quick fox jumps over the lazy dog',
    content: 'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RERIBUTION://Alfredo sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  },
  {
    title: 'the quick fox jumps over the lazy dog',
    content: 'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RERIBUTION://Alfredo sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  },
  {
    title: 'the quick fox jumps over the lazy dog',
    content: 'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RERIBUTION://Alfredo sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  },
  {
    title: 'the quick fox jumps over the lazy dog',
    content: 'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RERIBUTION://Alfredo sit amet, consectetur adipiscing elit sed do eiusmod tempor.',
  },
];

const PricingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const currentPlans = pricingPlans[billingPeriod];

  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* ======================== PRICING PAGE HEADER ======================== */}
      <header className="w-full bg-[#FAFAFA] md:bg-white">
        <nav className="container mx-auto px-6 md:px-32 py-6 flex flex-col md:flex-row items-center md:justify-between">
          {/* Logo + Mobile Icons */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <Link to="/">
              <h3 className="text-2xl font-bold text-[#252B42]">Bandage</h3>
            </Link>
            <div className="flex md:hidden items-center gap-4 text-[#252B42]">
              <Search size={20} className="cursor-pointer" />
              <ShoppingCart size={20} className="cursor-pointer" />
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <Menu size={24} />
              </button>
            </div>
          </div>

          {/* Mobile Dropdown */}
          {isMenuOpen && (
            <div className="flex md:hidden flex-col items-center gap-8 mt-8 w-full pb-8">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Home</Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Product</Link>
              <Link to="/pricing" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Pricing</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Contact</Link>
            </div>
          )}

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-6 font-bold text-[#737373] text-sm">
            <li><Link to="/" className="hover:text-[#23A6F0]">Home</Link></li>
            <li><Link to="/shop" className="hover:text-[#23A6F0]">Product</Link></li>
            <li><Link to="/pricing" className="hover:text-[#23A6F0]">Pricing</Link></li>
            <li><Link to="/contact" className="hover:text-[#23A6F0]">Contact</Link></li>
          </ul>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-6 text-sm font-bold">
            <span className="text-[#23A6F0] cursor-pointer">Login</span>
            <button className="bg-[#23A6F0] text-white px-5 py-2.5 rounded-[5px] text-sm font-bold hover:bg-[#1a8cd1] transition-all flex items-center gap-2">
              Become a member <span>→</span>
            </button>
          </div>
        </nav>
      </header>

      {/* ======================== HERO SECTION ======================== */}
      <div className="bg-white w-full">
        <div className="container mx-auto px-6 md:px-32 py-16 flex flex-col items-center text-center gap-4">
          <span className="text-[#737373] font-bold text-xl uppercase tracking-wide">PRICING</span>
          <h1 className="text-[#252B42] text-4xl md:text-7xl font-bold leading-tight">Simple Pricing</h1>
          <div className="flex items-center gap-2 text-sm mt-2">
            <Link to="/" className="font-bold text-[#252B42] hover:text-[#23A6F0]">Home</Link>
            <ChevronRight size={14} className="text-[#BDBDBD]" />
            <span className="text-[#737373] font-bold">Pricing</span>
          </div>
        </div>
      </div>

      {/* ======================== PRICING SECTION ======================== */}
      <div className="bg-[#FAFAFA] py-16">
        <div className="container mx-auto px-6 md:px-32">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center gap-4 mb-12">
            <h2 className="text-[#252B42] text-3xl md:text-5xl font-bold">Pricing</h2>
            <p className="text-[#737373] font-semibold text-m max-w-[300px] md:max-w-[500px]">
              Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
            </p>
          </div>

          {/* Monthly / Yearly Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-lg font-bold ${billingPeriod === 'monthly' ? 'text-[#252B42]' : 'text-[#737373]'}`}>Monthly</span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${billingPeriod === 'yearly' ? 'bg-[#23A6F0]' : 'bg-[#D0D0D0]'}`}
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${billingPeriod === 'yearly' ? 'translate-x-7' : 'translate-x-1'}`}
              />
            </button>
            <span className={`text-lg font-bold ${billingPeriod === 'yearly' ? 'text-[#252B42]' : 'text-[#737373]'}`}>Yearly</span>
            <span className="bg-[#B2E3FF] text-[#23A6F0] text-m font-bold px-3 py-1.5 rounded-full">Save 25%</span>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 items-center max-w-none mx-auto">
            {currentPlans.map((plan, index) => (
              <div
                key={index}
                className={`flex flex-col items-center text-center px-16 py-12 border transition-all ${
                  plan.highlighted
                    ? 'bg-[#252B42] text-white border-[#252B42] md:py-20 md:-my-4 rounded-lg z-10'
                    : 'bg-white text-[#252B42] border-[#EBEBEB] rounded-lg md:py-16'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-[#252B42]'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm font-bold mb-6 ${plan.highlighted ? 'text-white/70' : 'text-[#737373]'}`}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-[#23A6F0]">
                    {plan.price}
                  </span>
                  <div className="flex flex-col items-start">
                    <span className="text-xl font-bold text-[#23A6F0]">$</span>
                  </div>
                </div>
                <span className={`text-sm font-bold mb-8 ${plan.highlighted ? 'text-white/70' : 'text-[#737373]'}`}>
                  Per {billingPeriod === 'monthly' ? 'Month' : 'Year'}
                </span>

                {/* Features */}
                <div className="flex flex-col gap-6 mb-10 w-full">
                  {plan.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${feature.included ? 'bg-[#2DC071]' : 'bg-[#BDBDBD]'}`}>
                        <Check size={14} className="text-white" />
                      </div>
                      <span className={`text-sm font-bold ${plan.highlighted ? 'text-white' : 'text-[#252B42]'}`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="w-full py-3 rounded-[5px] font-bold text-sm transition-all bg-[#23A6F0] text-white hover:bg-[#1a8cd1]">
                  Try for free
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================== TRUSTED BY BRAND LOGOS ======================== */}
      <div className="bg-[#FAFAFA] pt-16 md:pt-32 pb-12">
        <div className="container mx-auto px-6 md:px-32">
            <h3 className="text-[#252B42] text-lg md:text-2xl font-semibold text-center mb-8 max-w-[300px] md:max-w-none mx-auto">Trusted By Over 4000 Big Companies</h3>
          <div className="flex flex-col pt-8 md:flex-row flex-wrap justify-center items-center gap-10 md:gap-28">
            <FaHooli size={100} className="text-[#737373]" />
            <FaLyft size={100} className="text-[#737373]" />
            <FaLeaf size={100} className="text-[#737373]" />
            <FaStripe size={100} className="text-[#737373]" />
            <FaAws size={100} className="text-[#737373]" />
            <FaRedditAlien size={100} className="text-[#737373]" />
          </div>
        </div>
      </div>

      {/* ======================== PRICING FAQs ======================== */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6 md:px-32">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center gap-4 mb-12 max-w-[275px] md:max-w-none mx-auto">
            <h2 className="text-[#252B42] text-3xl md:text-6xl font-bold">Pricing FAQs</h2>
            <p className="text-[#737373] text-xl mb-16 max-w-[550px] font-semibold">
              Problems trying to resolve the conflict between the two major realms of Classical physics
            </p>
          </div>

          {/* FAQ Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-12 mx-auto max-w-[350px] md:max-w-none mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="flex gap-4">
                <ChevronRight size={18} className="text-[#23A6F0] flex-shrink-0 mt-1 hidden md:block" />
                <div className="flex flex-col gap-2">
                  <h5 className="text-[#252B42] font-bold text-xl">{faq.title}</h5>
                  <p className="text-[#737373] text-lg font-semibold leading-relaxed">{faq.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Haven't got your answer */}
          <p className="text-center text-[#737373] text-2xl font-semibold mt-12 py-18">
            Haven't got your answer? <span className="text-[#23A6F0] font-bold cursor-pointer">Contact our support</span>
          </p>
        </div>
      </div>

      {/* ======================== CTA - FREE TRIAL ======================== */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6 md:px-32 flex flex-col items-center text-center gap-6">
          <h2 className="text-[#252B42] text-4xl md:text-5xl font-bold">Start your 14 days free trial</h2>
          <p className="text-[#737373] text-m md:text-lg font-semibold max-w-[300px] md:max-w-[600px]">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RERIBUTION://Alfredo sit amet, consectetur.
          </p>
          <button className="bg-[#23A6F0] text-white px-10 py-3.5 rounded-[5px] font-semibold text-lg hover:bg-[#1a8cd1] transition-all">
            Try it free now
          </button>
          {/* Social Icons */}
          <div className="flex gap-6 mt-4">
            <FaTwitter size={36} className="text-[#55ACEE] cursor-pointer" />
            <FaFacebook size={36} className="text-[#395185] cursor-pointer" />
            <FaInstagram size={36} className="text-[#252B42] cursor-pointer" />
            <FaLinkedin size={36}className="text-[#0A66C2] cursor-pointer" />
          </div>
        </div>
      </div>

    </div>
  );
};

export default PricingPage;