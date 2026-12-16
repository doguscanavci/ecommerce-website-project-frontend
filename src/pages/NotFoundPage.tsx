import { Link } from 'react-router-dom';

// Hiçbir rotayla eşleşmeyen adresler için (App.tsx'te Switch'in en sonundaki path'siz Route)
const NotFoundPage = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-32 font-['Montserrat'] gap-6">
      <span className="text-[#BDBDBD] text-6xl font-bold">404</span>
      <h2 className="text-[#252B42] text-2xl font-bold">Page not found</h2>
      <p className="text-[#737373] text-sm">The page you are looking for does not exist or has been moved.</p>
      <Link
        to="/"
        className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
