import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

const ContactPage = () => {
  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* ======================== CONTACT HERO ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-20 md:py-32 flex flex-col items-center text-center gap-6">
        <h2 className="text-[#252B42] text-3xl md:text-4xl font-bold leading-tight max-w-[400px]">
          Get answers to all your questions.
        </h2>
        <p className="text-[#737373] text-sm max-w-[350px]">
          Problems trying to resolve the conflict between the two major realms of Classical physics:
        </p>
        <button className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm uppercase hover:bg-[#1a8cd1] transition-all">
          CONTACT OUR COMPANY
        </button>

        {/* Social Media Icons */}
        <div className="flex gap-6 mt-4">
          <FaTwitter size={24} className="text-[#252B42] cursor-pointer hover:text-[#23A6F0] transition-colors" />
          <FaFacebook size={24} className="text-[#252B42] cursor-pointer hover:text-[#23A6F0] transition-colors" />
          <FaInstagram size={24} className="text-[#252B42] cursor-pointer hover:text-[#23A6F0] transition-colors" />
          <FaLinkedin size={24} className="text-[#252B42] cursor-pointer hover:text-[#23A6F0] transition-colors" />
        </div>
      </div>

    </div>
  );
};

export default ContactPage;