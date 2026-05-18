import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../store/actions/productActions';
import { FaHooli, FaLyft, FaStripe, FaAws, FaRedditAlien, FaLeaf } from 'react-icons/fa';

const BASE_URL = 'https://workintech-fe-ecommerce.onrender.com';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedImage, setSelectedImage] = useState(0);

  const { productList } = useSelector(state => state.product);

  useEffect(() => {
    if (productList.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, productList.length]);

  useEffect(() => {
    setLoading(true);
    axios.get(`${BASE_URL}/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setSelectedImage(0);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <p className="text-[#737373]">Yükleniyor...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center py-40">
        <p className="text-red-500">Ürün bulunamadı.</p>
      </div>
    );
  }

  const images = product.images || [];
  const secondImage = images[1]?.url || productList.find(p => p.images?.[0]?.url !== images[0]?.url)?.images?.[0]?.url;
  const originalPrice = (product.price * 2).toFixed(2);
  const stars = '★★★★☆';

  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* ======================== BREADCRUMB ======================== */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto px-6 md:px-32 py-8 md:py-8 flex items-center justify-center md:justify-start gap-2 text-sm">
          <span className="font-bold text-[#252B42]">Home</span>
          <span className="text-[#BDBDBD]">›</span>
          <span className="text-[#BDBDBD]">Shop</span>
        </div>
      </div>

      {/* ======================== PRODUCT HERO (Image + Info) ======================== */}
      <div className="bg-[#FAFAFA] w-full pb-12">
        <div className="container mx-auto px-6 md:px-32 py-14">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Product Image Slider */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="relative w-full h-[435px] overflow-hidden rounded bg-white">
                <img
                  src={selectedImage === 0 ? images[0]?.url : secondImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {/* Slider Arrows */}
                <button
                  onClick={() => setSelectedImage(i => i === 0 ? 1 : 0)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-9xl font-light cursor-pointer select-none"
                >
                  ‹
                </button>
                <button
                  onClick={() => setSelectedImage(i => i === 0 ? 1 : 0)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-9xl font-light cursor-pointer select-none"
                >
                  ›
                </button>
              </div>
              {/* Thumbnails */}
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedImage(0)}
                  className={`w-20 h-20 overflow-hidden rounded border-2 ${
                    selectedImage === 0 ? 'border-[#23A6F0]' : 'border-transparent'
                  }`}
                >
                  <img src={images[0]?.url} alt="" className="w-full h-full object-cover" />
                </button>
                <button
                  onClick={() => setSelectedImage(1)}
                  className={`w-20 h-20 overflow-hidden rounded border-2 ${
                    selectedImage === 1 ? 'border-[#23A6F0]' : 'border-transparent'
                  }`}
                >
                  <img src={secondImage} alt="" className="w-full h-full object-cover" />
                </button>
              </div>
            </div>

            {/* Product Info (Name, Rating, Price, Stock, Description, Colors, Actions) */}
            <div className="flex-1 flex flex-col gap-4 py-4">
              <h2 className="text-[#252B42] text-xl font-medium">{product.name}</h2>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 text-lg">{stars}</span>
                <span className="text-[#737373] text-sm font-bold">10 Reviews</span>
              </div>

              {/* Price */}
              <h3 className="text-[#252B42] text-2xl font-bold">${product.price}</h3>

              {/* Stock Status */}
              <div className="flex items-center gap-2 text-sm font-bold">
                <span className="text-[#737373]">Availability :</span>
                <span className={product.stock > 0 ? 'text-[#23A6F0]' : 'text-red-500'}>
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              {/* Description */}
              <p className="text-[#737373] text-sm leading-relaxed mt-4">
                {product.description}
              </p>

              <hr className="border-[#EBEBEB] my-4" />

              {/* Color Options */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#23A6F0] cursor-pointer"></div>
                <div className="w-8 h-8 rounded-full bg-[#23856D] cursor-pointer"></div>
                <div className="w-8 h-8 rounded-full bg-[#E77C40] cursor-pointer"></div>
                <div className="w-8 h-8 rounded-full bg-[#252B42] cursor-pointer"></div>
              </div>

              {/* Action Buttons (Select, Favorite, Cart, View) */}
              <div className="flex items-center gap-3 mt-6">
                <button className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all">
                  Select Options
                </button>
                <button className="border border-[#E8E8E8] rounded-full p-3 hover:border-[#23A6F0] transition-all">
                  <Heart size={18} className="text-[#252B42]" />
                </button>
                <button className="border border-[#E8E8E8] rounded-full p-3 hover:border-[#23A6F0] transition-all">
                  <ShoppingCart size={18} className="text-[#252B42]" />
                </button>
                <button className="border border-[#E8E8E8] rounded-full p-3 hover:border-[#23A6F0] transition-all">
                  <Eye size={18} className="text-[#252B42]" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ======================== PRODUCT TABS (Description, Additional Info, Reviews) ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-12">
        {/* Tab Headers */}
        <div className="flex justify-center gap-8 border-b border-[#EBEBEB] pb-4 mb-8">
          {['description', 'additional', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-bold ${
                activeTab === tab ? 'text-[#252B42] border-b-2 border-[#252B42] pb-4 -mb-[17px]' : 'text-[#737373]'
              }`}
            >
              {tab === 'description' && 'Description'}
              {tab === 'additional' && 'Additional Information'}
              {tab === 'reviews' && 'Reviews (10)'}
            </button>
          ))}
        </div>

        {/* Tab Content - Description */}
        {activeTab === 'description' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Image */}
            <div className="w-full h-[400px] overflow-hidden rounded">
              <img
                src={images[0]?.url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Text Content */}
            <div className="flex flex-col gap-6">
              <h4 className="text-[#252B42] text-2xl font-bold">the quick fox jumps over</h4>
              <p className="text-[#737373] text-sm leading-relaxed">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official
                consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
              </p>
              <p className="text-[#737373] text-sm leading-relaxed">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official
                consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
              </p>
              <p className="text-[#737373] text-sm leading-relaxed">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official
                consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
              </p>
            </div>
            {/* Feature Lists */}
            <div className="flex flex-col gap-6">
              <h4 className="text-[#252B42] text-2xl font-bold">the quick fox jumps over</h4>
              <ul className="flex flex-col gap-3 text-[#737373] text-sm">
                <li className="flex items-center gap-2"><span className="text-[#252B42]">›</span> the quick fox jumps over the lazy dog</li>
                <li className="flex items-center gap-2"><span className="text-[#252B42]">›</span> the quick fox jumps over the lazy dog</li>
                <li className="flex items-center gap-2"><span className="text-[#252B42]">›</span> the quick fox jumps over the lazy dog</li>
                <li className="flex items-center gap-2"><span className="text-[#252B42]">›</span> the quick fox jumps over the lazy dog</li>
              </ul>
              <h4 className="text-[#252B42] text-2xl font-bold">the quick fox jumps over</h4>
              <ul className="flex flex-col gap-3 text-[#737373] text-sm">
                <li className="flex items-center gap-2"><span className="text-[#252B42]">›</span> the quick fox jumps over the lazy dog</li>
                <li className="flex items-center gap-2"><span className="text-[#252B42]">›</span> the quick fox jumps over the lazy dog</li>
                <li className="flex items-center gap-2"><span className="text-[#252B42]">›</span> the quick fox jumps over the lazy dog</li>
              </ul>
            </div>
          </div>
        )}
        {/* Tab Content - Additional Info */}
        {activeTab === 'additional' && (
          <div>
            <p className="text-[#737373] text-sm">Additional information will be added here.</p>
          </div>
        )}
        {/* Tab Content - Reviews */}
        {activeTab === 'reviews' && (
          <div>
            <p className="text-[#737373] text-sm">Reviews will be added here.</p>
          </div>
        )}
      </div>

      {/* ======================== BESTSELLER PRODUCTS ======================== */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto px-6 md:px-32 py-12">
          <h3 className="text-[#252B42] text-2xl font-bold uppercase mb-8">BESTSELLER PRODUCTS</h3>
          <hr className="border-[#EBEBEB] mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {productList.slice(0, 8).map((p, index) => (
              <div key={p.id} className={index >= 4 ? 'hidden md:block' : ''}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================== BRAND LOGOS ======================== */}
      <div className="bg-[#FAFAFA] py-12">
        <div className="container mx-auto px-6 md:px-32 flex flex-col md:flex-row flex-wrap justify-center items-center gap-10 md:gap-16">
          <FaHooli size={100} className="text-[#737373]" />
          <FaLyft size={100} className="text-[#737373]" />
          <FaLeaf size={100} className="text-[#737373]" />
          <FaStripe size={100} className="text-[#737373]" />
          <FaAws size={100} className="text-[#737373]" />
          <FaRedditAlien size={100} className="text-[#737373]" />
        </div>
      </div>

    </div>
  );
};

export default ProductDetailPage;