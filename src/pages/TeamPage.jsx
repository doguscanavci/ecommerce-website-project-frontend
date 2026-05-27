import { FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';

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
  {
    name: 'Emily Carter',
    role: 'Frontend Developer',
    img: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'Michael Roberts',
    role: 'Backend Developer',
    img: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    name: 'Jessica Brown',
    role: 'UI/UX Designer',
    img: 'https://randomuser.me/api/portraits/women/25.jpg',
  },
  {
    name: 'Daniel Wilson',
    role: 'QA Engineer',
    img: 'https://randomuser.me/api/portraits/men/88.jpg',
  },
  {
    name: 'Olivia Martinez',
    role: 'DevOps Engineer',
    img: 'https://randomuser.me/api/portraits/women/90.jpg',
  },
];

const TeamPage = () => {
  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* ======================== TEAM HEADER ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-16 md:py-20 flex flex-col items-center text-center gap-4">
        <h2 className="text-[#252B42] text-3xl md:text-4xl font-bold leading-tight">
          Meet Our Team
        </h2>
        <p className="text-[#737373] text-sm max-w-[400px]">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics: Newtonian mechanics
        </p>
      </div>

      {/* ======================== TEAM MEMBERS GRID ======================== */}
      <div className="container mx-auto px-6 md:px-32 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="flex flex-col items-center md:items-start gap-4">
              {/* Member Photo */}
              <div className="w-full aspect-square overflow-hidden bg-[#FAFAFA]">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Member Info */}
              <div className="flex flex-col items-center md:items-start gap-1">
                <h5 className="text-[#252B42] font-bold text-base">{member.name}</h5>
                <p className="text-[#737373] text-sm">{member.role}</p>
              </div>
              {/* Social Links */}
              <div className="flex gap-4">
                <FaTwitter size={18} className="text-[#23A6F0] cursor-pointer" />
                <FaFacebook size={18} className="text-[#23A6F0] cursor-pointer" />
                <FaInstagram size={18} className="text-[#23A6F0] cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default TeamPage;