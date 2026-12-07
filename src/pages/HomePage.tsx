import { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// Bileşen olan `Swiper` ile çakışmasın diye slider nesnesinin tipini başka adla alıyoruz
import type { Swiper as SwiperType } from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../store/actions/productActions';
import { useAppSelector, useAppDispatch } from '../store/hooks';

const HomePage = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const dispatch = useAppDispatch();
  const { productList, fetchState } = useAppSelector(state => state.product);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="w-full flex flex-col font-['Montserrat'] overflow-x-hidden">
      
      {/* ======================== HERO SLIDER ======================== */}
      <section className="w-full relative min-h-[600px] md:min-h-[716px] overflow-hidden">
        <Swiper 
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          modules={[Navigation, Pagination]}
          navigation={true}
          loop={true}
          touchStartPreventDefault={false}
          pagination={{ 
            clickable: true,
            renderBullet: (_index, className) => {
              return `<span class="${className} !w-16 md:!w-20 !h-1.5 !bg-white !rounded-none !opacity-30 !mx-0 cursor-pointer transition-all"></span>`;
            },
          }}
          className="h-[600px] md:h-[716px] w-full relative
            [&_.swiper-button-next]:!text-white md:[&_.swiper-button-next]:!flex [&_.swiper-button-next]:!hidden [&_.swiper-button-next]:!z-[100]
            [&_.swiper-button-prev]:!text-white md:[&_.swiper-button-prev]:!flex [&_.swiper-button-prev]:!hidden [&_.swiper-button-prev]:!z-[100]
            [&_.swiper-pagination]:!flex [&_.swiper-pagination]:!justify-center [&_.swiper-pagination]:!gap-2 [&_.swiper-pagination]:!z-[100] [&_.swiper-pagination]:!bottom-10
            [&_.swiper-pagination]:opacity-0 md:[&_.swiper-pagination]:opacity-100
            [&_.swiper-pagination-bullet-active]:!opacity-100"
        >
          <div className="md:hidden absolute inset-0 z-[150] pointer-events-none flex items-center justify-between px-2">
            <button 
              type="button"
              onPointerDown={(e) => { e.stopPropagation(); swiperRef.current?.slidePrev(); }}
              className="text-6xl font-light text-white cursor-pointer p-4 pointer-events-auto active:scale-90 select-none"
            >‹</button>
            <button 
              type="button"
              onPointerDown={(e) => { e.stopPropagation(); swiperRef.current?.slideNext(); }}
              className="text-6xl font-light text-white cursor-pointer p-4 pointer-events-auto active:scale-90 select-none"
            >›</button>
          </div>
          
          {/* Slide 1 */}
          <SwiperSlide className="relative w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2072" 
              className="absolute inset-0 w-full h-full object-cover"
              alt="hero"
            />
            <div className="absolute inset-0 bg-black/10 z-[5]"></div>
            <div className="absolute inset-0 z-10 flex items-center">
              <div className="container mx-auto px-6 md:px-32">
                <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 md:gap-8 text-white">
                  <h5 className="font-bold text-sm md:text-base tracking-[0.1em] uppercase">SUMMER 2020</h5>
                  <h1 className="text-4xl md:text-[58px] font-bold uppercase leading-[1.2] max-w-[600px]">New Collection</h1>
                  <h4 className="text-lg md:text-[20px] font-normal max-w-[375px] leading-[1.5]">We know how large objects will act, but things on a small scale.</h4>
                  <button className="bg-[#2DC071] px-10 py-4 rounded-[5px] font-bold text-xl uppercase hover:bg-[#25a05f] transition-all text-white mt-4">Shop Now</button>
                </div>
              </div>
            </div>
          </SwiperSlide>
          
          {/* Slide 2 */}
          <SwiperSlide className="relative w-full h-full bg-[#23856D] flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2072" 
              className="absolute inset-0 w-full h-full object-cover"
              alt="hero"
            />
            <div className="text-center text-white px-10">
              <h2 className="text-5xl font-bold uppercase mb-4">Quality Designs</h2>
              <p className="text-xl">Discover our latest autumn trends.</p>
              <button className="bg-white text-[#23856D] px-10 py-4 rounded-[5px] font-bold text-xl uppercase mt-8 transition-all">View All</button>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* ======================== EDITOR'S PICK ======================== */}
      <section className="bg-[#FAFAFA] py-20 px-10">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-[#252B42] uppercase tracking-tight">EDITOR'S PICK</h3>
            <p className="text-[#737373] text-sm">Problems trying to resolve the conflict between </p>
          </div>
          <div className="flex flex-col md:flex-row gap-8 h-auto md:h-[500px]">
            <div className="relative flex-[2] group overflow-hidden">
              <img src="https://images.unsplash.com/photo-1550246140-5119ae4790b8?q=80&w=1000" alt="men" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-end justify-center pb-8">
                <button className="bg-white px-12 py-3 font-bold text-[#252B42] uppercase shadow-md hover:bg-gray-100 transition-all">Men</button>
              </div>
            </div>
            <div className="relative flex-1 group overflow-hidden">
              <img src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1000" alt="women" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-end justify-center pb-8">
                <button className="bg-white px-8 py-3 font-bold text-[#252B42] uppercase shadow-md hover:bg-gray-100 transition-all">Women</button>
              </div>
            </div>
            <div className="flex flex-col gap-8 flex-1">
              <div className="relative h-1/2 group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?q=80&w=1000" alt="accessories" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-end justify-center pb-8">
                  <button className="bg-white px-6 py-3 font-bold text-[#252B42] uppercase shadow-md hover:bg-gray-100 transition-all">Accessories</button>
                </div>
              </div>
              <div className="relative h-1/2 group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=1000" alt="kids" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-end justify-center pb-8">
                  <button className="bg-white px-10 py-3 font-bold text-[#252B42] uppercase shadow-md hover:bg-gray-100 transition-all">Kids</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== BESTSELLER PRODUCTS ======================== */}
      <section className="container mx-auto px-10 py-20 flex flex-col items-center gap-20">

        {/* Section Header */}
        <div className="text-center">
          <h4 className="text-[#737373] text-xl font-normal">Featured Products</h4>
          <h3 className="text-[#252B42] text-2xl font-bold tracking-tight uppercase">BESTSELLER PRODUCTS</h3>
          <p className="text-[#737373] text-sm">Problems trying to resolve the conflict between </p>
        </div>

        {/* Loading & Error States */}
        {fetchState === 'FETCHING' && (
          <p className="text-[#737373]">Yükleniyor...</p>
        )}
        {fetchState === 'FAILED' && (
          <p className="text-red-500">Ürünler yüklenemedi.</p>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-20 w-full">
          {productList.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      
      {/* ======================== PROMOTIONAL PRODUCT SLIDER ======================== */}
      <section className="bg-[#23856D] w-full relative min-h-[600px] md:min-h-[716px] overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={true} 
          loop={true}
          pagination={{ 
            clickable: true,
            renderBullet: (_index, className) => {
              return `<span class="${className} !w-16 md:!w-20 !h-1.5 !bg-white !rounded-none !opacity-30 !mx-0 cursor-pointer transition-all"></span>`;
            },
          }}
          className="w-full h-full 
            [&_.swiper-button-next]:!text-white md:[&_.swiper-button-next]:!flex [&_.swiper-button-next]:!hidden
            [&_.swiper-button-prev]:!text-white md:[&_.swiper-button-prev]:!flex [&_.swiper-button-prev]:!hidden
            [&_.swiper-pagination]:!bottom-10 [&_.swiper-pagination]:flex [&_.swiper-pagination]:justify-center [&_.swiper-pagination]:gap-2
            [&_.swiper-pagination-bullet-active]:!opacity-100"
        >

          {/* Slide 1 */}
          <SwiperSlide>
            <div className="container mx-auto px-10 pt-16 md:pt-28 flex flex-col md:flex-row items-center gap-10 h-full">
              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-8 text-white flex-1 pb-10 md:pb-40">
                <h5 className="text-xl font-normal uppercase tracking-wide">SUMMER 2020</h5>
                <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-[440px]">Vita Classic Product</h2>
                <p className="text-sm font-normal max-w-[340px]">We know how large objects will act, but things on a small scale.</p>
                <div className="flex flex-col items-center md:items-start gap-4 w-full">
                  <span className="text-2xl font-bold">$16.48</span>
                  <div className="flex items-center justify-center md:justify-start gap-6 w-full">
                    <button className="bg-[#2DC071] px-10 py-4 rounded-md font-bold text-sm uppercase hover:scale-110 transition-all text-white shadow-lg">Add to Cart</button>
                  </div>
                </div>
              </div>
              {/* Product Image */}
              <div className="flex-1 w-full flex items-end justify-center pb-24 md:pb-0">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000" alt="classic" className="w-4/5 md:w-full max-w-[350px] md:max-w-[500px] h-auto object-contain" />
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="w-full h-full flex items-center justify-center text-white">
              <h2 className="text-4xl">Other Product</h2>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* ======================== CTA BANNER ======================== */}
      <section className="w-full bg-white pt-16 md:pt-0">
        <div className="container mx-auto px-6 md:px-32 flex flex-col md:flex-row items-center md:gap-20">
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left order-1 md:order-2">
            <h5 className="text-[#BDBDBD] font-bold text-sm md:text-base tracking-wide uppercase mb-6 md:mb-8">SUMMER 2020</h5>
            <h2 className="text-[#252B42] text-[40px] md:text-[58px] font-bold leading-[50px] md:leading-tight max-w-[200px] md:max-w-[500px] mb-6 md:mb-8">Part of the Neural Universe</h2>
            <h4 className="text-[#737373] text-xl font-normal max-w-[200px] md:max-w-[350px] leading-relaxed mb-8 md:mb-8">We know how large objects will act, but things on a small scale.</h4>
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">
              <button className="bg-[#23A6F0] md:bg-[#2DC071] w-[185px] md:w-auto px-14 md:px-10 py-4 rounded-[5px] font-bold text-sm uppercase text-white hover:opacity-90 transition-all">BUY NOW</button>
              <button className="border border-[#23A6F0] md:border-[#2DC071] text-[#23A6F0] md:text-[#2DC071] w-[185px] md:w-auto px-10 md:px-10 py-4 rounded-[5px] font-bold text-sm uppercase hover:bg-gray-50 transition-all">LEARN MORE</button>
            </div>
          </div>
          {/* Image */}
          <div className="flex-1 order-2 md:order-1 w-full flex justify-center mt-4 md:mt-0">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000" 
              alt="Neural Universe" 
              className="w-full max-w-[380px] md:max-w-none h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* ======================== FEATURED POSTS ======================== */}
      <section className="container mx-auto px-6 md:px-32 py-20 md:py-32">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-2 mb-20">
          <h6 className="text-[#23A6F0] text-sm font-bold tracking-wide">Practice Advice</h6>
          <h2 className="text-[#252B42] text-[40px] font-bold tracking-tight">Featured Posts</h2>
          <p className="text-[#737373] text-sm max-w-[460px]">Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics</p>
        </div>
        {/* Post Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {[1, 2, 3].map((post) => (
            <div key={post} className="bg-white shadow-sm flex flex-col border border-[#EBEBEB]">
              {/* Post Image & Badge */}
              <div className="relative w-full h-[300px]">
                <img 
                  src="https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2072" 
                  alt="post" 
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-5 left-5 bg-[#E74040] text-white text-sm font-bold px-3 py-1 rounded-[3px] shadow-md uppercase">New</span>
              </div>
              {/* Post Content */}
              <div className="p-6 flex flex-col gap-4">
                {/* Tags */}
                <div className="flex gap-4 text-xs font-normal">
                  <span className="text-[#8EC2F2]">Google</span>
                  <span className="text-[#737373]">Trending</span>
                  <span className="text-[#737373]">New</span>
                </div>
                {/* Title */}
                <h4 className="text-[#252B42] text-xl font-normal leading-relaxed max-w-[250px]">Loudest à la Madison #1 (L'integral)</h4>
                {/* Description */}
                <p className="text-[#737373] text-sm font-normal leading-relaxed">We focus on ergonomics and meeting you where you work. It's only a keystroke away.</p>
                {/* Date & Comments */}
                <div className="flex justify-between items-center py-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#737373]">
                    <span className="text-[#23A6F0]">⏰</span> 22 April 2021
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#737373]">
                    <span className="text-[#23856D]">📊</span> 10 comments
                  </div>
                </div>
                {/* Learn More Link */}
                <button className="flex items-center gap-2 text-[#737373] font-bold text-sm hover:text-[#23A6F0] transition-colors w-fit">
                  Learn More <span className="text-[#23A6F0] text-xl">›</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default HomePage;