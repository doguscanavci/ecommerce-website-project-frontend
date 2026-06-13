import { Link } from 'react-router-dom';
import { FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaHooli, FaLyft, FaStripe, FaAws, FaRedditAlien, FaLeaf } from 'react-icons/fa';
import { Play } from 'lucide-react';

const teamMembers = [
  {
    name: 'James Anderson',
    role: 'Project Manager',
    img: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Full Stack Developer',
    img: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'David Thompson',
    role: 'Frontend Developer',
    img: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
];

const AboutPage = () => {
 
  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* ======================== HERO SECTION ======================== */}
      <div className="bg-white w-full">
        <div className="container mx-auto px-6 md:px-32 py-24 md:py-16 flex flex-col md:flex-row items-center gap-36 md:gap-10">
          {/* Left: Text */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-6">
            <span className="hidden md:block text-[#252B42] font-bold text-sm uppercase tracking-wide">ABOUT COMPANY</span>
            <h1 className="text-[#252B42] text-4xl md:text-5xl font-bold leading-tight">ABOUT US</h1>
            <p className="text-[#737373] font-semibold text-sm max-w-[200px] md:max-w-[350px]">
            We know how large objects will act, but things on a small scale just do not act that way.
            </p>
            <button className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all">
              Get Quote Now
            </button>
          </div>
          {/* Right: Image */}
          <div className="flex-1 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000"
              alt="About Us"
              className="w-full max-w-[400px] h-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* ======================== STATS & DESCRIPTION ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-6">
        {/* Description */}
        <div className="flex flex-col md:flex-row gap-8 mb-16 max-w-[300px] md:max-w-none mx-auto md:mx-0">
        <div className="flex-1">
            <p className="text-[#E74040] font-semibold text-sm mb-6 text-center md:text-left">Problems trying</p>
            <h3 className="text-[#252B42] text-2xl font-bold leading-tight text-center md:text-left">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
            </h3>
            </div>
            <div className="flex-1 mt-10 md:mt-[2.75rem]">
            <p className="text-[#737373] text-sm leading-relaxed text-center md:text-left">
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics.
            </p>
        </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 py-30 gap-30 md:gap-8 text-center">
          <div className="flex flex-col gap-2">
            <h2 className="text-[#252B42] text-5xl font-bold">15K</h2>
            <p className="text-[#737373] text-sm font-bold">Happy Customers</p>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-[#252B42] text-5xl font-bold">150K</h2>
            <p className="text-[#737373] text-sm font-bold">Monthly Visitors</p>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-[#252B42] text-5xl font-bold">15</h2>
            <p className="text-[#737373] text-sm font-bold">Countries Worldwide</p>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-[#252B42] text-5xl font-bold">100+</h2>
            <p className="text-[#737373] text-sm font-bold">Top Partners</p>
          </div>
        </div>
      </div>

      {/* ======================== VIDEO SECTION ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-12">
        <div className="relative w-full h-[300px] md:h-[500px] rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000"
            alt="Video thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="bg-[#23A6F0] w-16 h-16 rounded-full flex items-center justify-center hover:bg-[#1a8cd1] transition-all">
              <Play size={24} className="text-white ml-1" fill="white" />
            </button>
          </div>
        </div>
      </div>

      {/* ======================== MEET OUR TEAM ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-16">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center font-semibold gap-4 mb-12 max-w-[225px] md:max-w-none mx-auto md:mx-0">
          <h2 className="text-[#252B42] text-3xl md:text-4xl font-bold">Meet Our Team</h2>
          <p className="text-[#737373] text-sm max-w-[400px]">
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>
        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="flex flex-col items-center gap-4">
              <div className="w-full aspect-square overflow-hidden bg-[#FAFAFA]">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col items-center gap-1">
                <h5 className="text-[#252B42] font-bold text-base">{member.name}</h5>
                <p className="text-[#737373] text-sm">{member.role}</p>
              </div>
              <div className="flex gap-4">
                <FaTwitter size={18} className="text-[#23A6F0] cursor-pointer" />
                <FaFacebook size={18} className="text-[#23A6F0] cursor-pointer" />
                <FaInstagram size={18} className="text-[#23A6F0] cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ======================== BIG COMPANIES ======================== */}
      <div className="bg-[#FAFAFA] py-16">
        <div className="container mx-auto px-6 md:px-32 flex flex-col items-center text-center gap-8 max-w-[250px] md:max-w-none mx-auto md:mx-0">
          <h2 className="text-[#252B42] text-3xl md:text-4xl font-bold">Big Companies Are Here</h2>
          <p className="text-[#737373] text-sm max-w-[500px]">
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
          <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-10 md:gap-26 mt-4">
            <FaHooli size={100} className="text-[#737373]" />
            <FaLyft size={100} className="text-[#737373]" />
            <FaLeaf size={100} className="text-[#737373]" />
            <FaStripe size={100} className="text-[#737373]" />
            <FaAws size={100} className="text-[#737373]" />
            <FaRedditAlien size={100} className="text-[#737373]" />
          </div>
        </div>
      </div>

      {/* ======================== CTA BANNER (Now Let's Grow Yours) ======================== */}
        <div className="bg-[#2A7CC7] w-full">
            <div className="flex flex-col md:flex-row items-stretch">
                {/* Left: Text */}
                <div className="flex-1 flex flex-col items-center text-center gap-6 py-16 px-6 md:px-32 justify-center">
                    <span className="text-white font-bold text-sm uppercase tracking-wide">WORK WITH US</span>
                    <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight">Now Let's grow Yours</h2>
                    <p className="text-white text-sm max-w-[400px]">
                    The gradual accumulation of information about atomic and small-scale behavior during the first quarter of the 20th
                    </p>
                    <button className="border border-white text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-white hover:text-[#2A7CC7] transition-all">
                    WORK WITH US
                    </button>
                </div>
                {/* Right: Image */}
                <div className="hidden md:block flex-1 max-h-[700px] overflow-hidden">
                    <img
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000"
                    alt="Grow yours"
                    className="w-full h-full object-cover object-top"
                    />
                </div>
            </div>
        </div>

    </div>
  );
};

export default AboutPage;