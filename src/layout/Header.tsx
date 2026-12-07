import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { Search, ShoppingCart, Menu, User, Heart, Phone, Mail, ChevronDown, Trash2 } from 'lucide-react';
import { FaInstagram, FaYoutube, FaFacebook, FaTwitter } from 'react-icons/fa';
import md5 from 'md5';
import { logoutUser } from '../store/actions/clientActions';
import { fetchCategories } from '../store/actions/productActions';
import { setCartOpen, removeFromCart } from '../store/actions/shoppingCartActions'; // <--- removeFromCart eklendi

const getGravatarUrl = (email: string, size = 30) => {
  const hash = md5(email.trim().toLowerCase());
  return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon`;
};

const slugify = (text: string) => {
  return text
    .toLowerCase()
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/\s+/g, '-');
};

const genderToSlug = (gender: string) => gender === 'k' ? 'kadin' : 'erkek';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.client.user);
  const categories = useAppSelector((state) => state.product.categories);
  const cart = useAppSelector((state) => state.shoppingCart.cart);
  const isCartOpen = useAppSelector((state) => state.shoppingCart.isOpen);

  const isLoggedIn = user && user.email;

  // Total item count in cart
  const cartItemCount = cart.reduce((sum, item) => sum + item.count, 0);
  // Total price
  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.count), 0);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length]);

  const womenCategories = categories.filter((c) => c.gender === 'k');
  const menCategories = categories.filter((c) => c.gender === 'e');

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const handleRemoveProduct = (productId: number) => {
    dispatch(removeFromCart(productId));
  };

  return (
    <header className="w-full bg-white font-['Montserrat']">

      {/* INFORMATION BAR - DESKTOP */}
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

      {/* NAVIGATION BAR */}
      <nav className="container mx-auto px-6 md:px-32 py-6 flex flex-col md:flex-row items-center md:justify-between">

        {/* Logo + Mobile Hamburger */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link to="/">
            <h3 className="text-[#252B42] font-bold text-2xl">Bandage</h3>
          </Link>
          <div className="flex md:hidden items-center gap-4">
            {/* Mobile Cart Icon */}
            <div
              className="relative text-[#252B42] cursor-pointer"
              onClick={() => dispatch(setCartOpen(!isCartOpen))}
            >
              <ShoppingCart size={22} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#23A6F0] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#252B42]"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="flex md:hidden flex-col items-center gap-8 mt-8 w-full pb-8">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Home</Link>
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Shop</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">About</Link>
            <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Blog</Link>
            <Link to="/team" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Team</Link>
            <Link to="/pricing" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Pricing</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-[#737373] text-2xl font-medium">Contact</Link>

            {isLoggedIn ? (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 text-[#23A6F0] font-medium text-xl">
                  <img src={getGravatarUrl(user.email, 30)} alt={user.name} className="w-8 h-8 rounded-full" />
                  <span>{user.name}</span>
                </div>
                <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="text-red-500 font-medium text-lg">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 text-[#23A6F0] font-medium text-3xl cursor-pointer">
                <User size={24} /> <span>Login / Register</span>
              </Link>
            )}

            <Search size={24} className="text-[#23A6F0] cursor-pointer" />
            <div className="flex items-center gap-1 text-[#23A6F0] cursor-pointer">
              <Heart size={24} /> <span className="text-sm">1</span>
            </div>
          </div>
        )}

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 font-bold text-[#737373] text-sm">
          <li><Link to="/" className="hover:text-[#23A6F0]">Home</Link></li>

          {/* Shop Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setIsShopOpen(true)}
            onMouseLeave={() => setIsShopOpen(false)}
          >
            <Link to="/shop" className="hover:text-[#23A6F0] flex items-center gap-1">
              Shop <ChevronDown size={14} />
            </Link>
            {isShopOpen && categories.length > 0 && (
              <div className="absolute top-full left-0 bg-white shadow-lg border border-[#EBEBEB] rounded p-6 z-50 flex gap-10 min-w-[300px]">
                <div className="flex flex-col gap-2 min-w-[120px]">
                  <h6 className="text-[#252B42] font-bold text-sm mb-2">Kadın</h6>
                  {womenCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop/${genderToSlug(cat.gender)}/${slugify(cat.title)}/${cat.id}`}
                      className="text-[#737373] text-sm hover:text-[#23A6F0]"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col gap-2 min-w-[120px]">
                  <h6 className="text-[#252B42] font-bold text-sm mb-2">Erkek</h6>
                  {menCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop/${genderToSlug(cat.gender)}/${slugify(cat.title)}/${cat.id}`}
                      className="text-[#737373] text-sm hover:text-[#23A6F0]"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>

          <li><Link to="/about" className="hover:text-[#23A6F0]">About</Link></li>
          <li><Link to="/blog" className="hover:text-[#23A6F0]">Blog</Link></li>
          <li><Link to="/team" className="hover:text-[#23A6F0]">Team</Link></li>
          <li><Link to="/pricing" className="hover:text-[#23A6F0]">Pricing</Link></li>
          <li><Link to="/contact" className="hover:text-[#23A6F0]">Contact</Link></li>
        </ul>

        {/* Desktop Right Icons */}
        <div className="hidden md:flex items-center gap-6 text-[#23A6F0] font-bold text-sm">
          {isLoggedIn ? (
            <div className="relative group">
              <div className="flex items-center gap-2 cursor-pointer">
                <img src={getGravatarUrl(user.email, 30)} alt={user.name} className="w-7 h-7 rounded-full" />
                <span className="text-[#252B42]">{user.name}</span>
                <ChevronDown size={14} className="text-[#252B42]" />
              </div>
              <div className="absolute top-full right-0 bg-white shadow-lg border border-[#EBEBEB] rounded-lg py-2 z-50 min-w-[160px] hidden group-hover:block">
                <Link to="/orders" className="block px-4 py-2 text-sm text-[#737373] hover:bg-[#FAFAFA] hover:text-[#23A6F0]">Siparişlerim</Link>
                <hr className="border-[#EBEBEB] my-1" />
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-[#FAFAFA]">Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-2 cursor-pointer">
              <User size={16} /> <span>Login / Register</span>
            </Link>
          )}
          <Search size={18} className="cursor-pointer" />

          {/* Cart with Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => dispatch(setCartOpen(true))}
            onMouseLeave={() => dispatch(setCartOpen(false))}
          >
            <div 
              className="flex items-center gap-1 cursor-pointer py-2"
              onClick={() => dispatch(setCartOpen(!isCartOpen))}
            >
              <ShoppingCart size={18} />
              <span>{cartItemCount}</span>
            </div>

            {isCartOpen && cart.length > 0 && (
              <div className="absolute top-full right-0 bg-white shadow-lg border border-[#EBEBEB] rounded-lg p-4 z-50 w-[340px]">
                <p className="text-[#252B42] font-bold text-sm mb-3">Sepetim ({cartItemCount} Ürün)</p>

                <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-3 items-center justify-between border-b border-[#F3F3F3] pb-2 last:border-0">
                      <div className="flex gap-3 items-center min-w-0 flex-1">
                        <img
                          src={item.product.images?.[0]?.url}
                          alt={item.product.name}
                          className="w-12 h-12 object-cover rounded flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[#252B42] text-xs font-bold truncate">{item.product.name}</p>
                          <p className="text-[#737373] text-xs">Adet: {item.count}</p>
                          <p className="text-[#23A6F0] text-sm font-bold">${(item.product.price * item.count).toFixed(2)}</p>
                        </div>
                      </div>

                      {/* Silme Butonu */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveProduct(item.product.id);
                        }}
                        className="text-[#737373] hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-red-50 flex-shrink-0"
                        title="Ürünü Sil"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <hr className="border-[#EBEBEB] my-3" />

                <div className="flex justify-between items-center mb-3">
                  <span className="text-[#252B42] font-bold text-sm">Toplam:</span>
                  <span className="text-[#23A6F0] font-bold text-base">${cartTotal.toFixed(2)}</span>
                </div>

                <div className="flex gap-2">
                  <Link
                    to="/cart"
                    onClick={() => dispatch(setCartOpen(false))}
                    className="flex-1 text-center border border-[#23A6F0] text-[#23A6F0] py-2 rounded text-sm font-bold hover:bg-[#23A6F0] hover:text-white transition-all"
                  >
                    Sepete Git
                  </Link>
                  <Link
                    to="/order"
                    onClick={() => dispatch(setCartOpen(false))}
                    className="flex-1 text-center bg-[#23A6F0] text-white py-2 rounded text-sm font-bold hover:bg-[#1a8cd1] transition-all"
                  >
                    Siparişi Tamamla
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 cursor-pointer"><Heart size={18} /> 1</div>
        </div>

      </nav>

      {/* Mobile Cart Dropdown */}
      {isCartOpen && cart.length > 0 && (
        <div className="md:hidden bg-white shadow-lg border-t border-[#EBEBEB] px-6 py-4">
          <p className="text-[#252B42] font-bold text-sm mb-3">Sepetim ({cartItemCount} Ürün)</p>
          <div className="flex flex-col gap-3 max-h-[250px] overflow-y-auto">
            {cart.map((item) => (
              <div key={item.product.id} className="flex gap-3 items-center justify-between border-b border-[#F3F3F3] pb-2 last:border-0">
                <div className="flex gap-3 items-center min-w-0 flex-1">
                  <img
                    src={item.product.images?.[0]?.url}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[#252B42] text-xs font-bold truncate">{item.product.name}</p>
                    <p className="text-[#737373] text-xs">Adet: {item.count}</p>
                    <p className="text-[#23A6F0] text-sm font-bold">${(item.product.price * item.count).toFixed(2)}</p>
                  </div>
                </div>

                {/* Mobile Silme Butonu */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveProduct(item.product.id);
                  }}
                  className="text-[#737373] hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-red-50 flex-shrink-0"
                  title="Ürünü Sil"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <hr className="border-[#EBEBEB] my-3" />
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#252B42] font-bold text-sm">Toplam:</span>
            <span className="text-[#23A6F0] font-bold">${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex gap-2">
            <Link
              to="/cart"
              onClick={() => dispatch(setCartOpen(false))}
              className="flex-1 text-center border border-[#23A6F0] text-[#23A6F0] py-2 rounded text-sm font-bold hover:bg-[#23A6F0] hover:text-white transition-all"
            >
              Sepete Git
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;