import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchCategories, fetchProducts } from '../store/actions/productActions';
import ProductCard from '../components/ProductCard';
import { FaHooli, FaLyft, FaStripe, FaAws, FaRedditAlien, FaLeaf } from 'react-icons/fa';

const LIMIT = 24;

const slugify = (text) => {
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

const genderToSlug = (gender) => gender === 'k' ? 'kadin' : 'erkek';

const ShopPage = () => {
  const dispatch = useDispatch();
  const { gender, categoryId } = useParams();
  const { categories, productList, fetchState, total } = useSelector(state => state.product);

  const [currentPage, setCurrentPage] = useState(1);
  const [viewType, setViewType] = useState('grid');
  const [sort, setSort] = useState('');
  const [filter, setFilter] = useState('');
  const totalPages = Math.ceil(total / LIMIT);

  // Fetch categories on initial mount // Kategorileri ilk açılışta çekme
  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length]);

  // Reset page to 1 when category changes // Kategori değiştiğinde sayfayı sıfırla
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryId]);

  // Main function to fetch products (used on page change and filter button) // Ürünleri fetch eden ana fonksiyon (Hem sayfa değişiminde hem de filtre butonunda çalışır)
  const loadProducts = (pageNumber = currentPage) => {
    const offset = (pageNumber - 1) * LIMIT;
    const queryParams = { limit: LIMIT, offset };

    if (categoryId) queryParams.category = categoryId;
    if (sort) queryParams.sort = sort;
    if (filter) queryParams.filter = filter;

    dispatch(fetchProducts(queryParams));
  };

  // Auto-fetch when page number, category, or sort changes // Sayfa numarası veya sıralama değiştikçe otomatik yükleme 
  useEffect(() => {
    loadProducts(currentPage);
  }, [dispatch, currentPage, categoryId, sort]);

  // Top 5 categories by rating
  const topCategories = [...categories]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  // Current category for breadcrumb
  const currentCategory = categories.find(c => String(c.id) === String(categoryId));

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);
      
      if (currentPage <= 3) {
        start = 2;
        end = 4;
      }
      if (currentPage >= totalPages - 2) {
        start = totalPages - 3;
        end = totalPages - 1;
      }
      
      for (let i = start; i <= end; i++) pages.push(i);
      
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* ======================== PAGE HEADER & BREADCRUMB ======================== */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto gap-14 px-6 md:px-32 py-6 flex flex-col items-center md:items-stretch md:flex-row md:justify-between">
          <h2 className="text-2xl font-bold text-[#252B42]">Shop</h2>
          <div className="flex items-center gap-2 text-sm mt-2 md:mt-0">
            <Link to="/" className="font-bold text-[#252B42]">Home</Link>
            <span className="text-[#BDBDBD]">›</span>
            <Link to="/shop" className="text-[#BDBDBD] hover:text-[#252B42]">Shop</Link>
            {currentCategory && (
              <>
                <span className="text-[#BDBDBD]">›</span>
                <span className="text-[#737373]">
                  {gender === 'kadin' ? 'Kadın' : 'Erkek'} / {currentCategory.title}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ======================== CATEGORY CARDS (Top 5 by Rating) ======================== */}
      <div className="bg-[#FAFAFA] py-8">
        <div className="container mx-auto px-6 md:px-32">
          <div className="grid grid-cols-1 md:flex md:flex-row gap-4">
            {topCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop/${genderToSlug(cat.gender)}/${slugify(cat.title)}/${cat.id}`}
                className="relative h-[300px] md:flex-1 overflow-hidden rounded cursor-pointer group"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#252B42]/40 flex flex-col items-center justify-center gap-2">
                  <span className="text-white font-bold text-base uppercase tracking-wide">{cat.title}</span>
                  <span className="text-white text-sm font-normal">
                    {cat.gender === 'k' ? 'Kadın' : 'Erkek'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ======================== FILTER BAR (Search, Sort, View Toggle) ======================== */}
      <div className="container mx-auto px-6 md:px-32 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[#737373] font-bold text-sm">Showing {productList.length} of {total} results</p>

        {/* View Toggle */}
        <div className="flex items-center font-bold gap-2 text-[#737373] text-sm">
          <span>Views:</span>
          <button
            onClick={() => setViewType('grid')}
            className={`border p-2 ${viewType === 'grid' ? 'border-[#23A6F0] text-[#23A6F0]' : 'border-[#EBEBEB]'} hover:border-[#23A6F0]`}
          >
            ⊞
          </button>
          <button
            onClick={() => setViewType('list')}
            className={`border p-2 ${viewType === 'list' ? 'border-[#23A6F0] text-[#23A6F0]' : 'border-[#EBEBEB]'} hover:border-[#23A6F0]`}
          >
            ☰
          </button>
        </div>

        {/* Filter + Sort + Button */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Filter..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-[#EBEBEB] px-4 py-2 text-sm text-[#737373] outline-none focus:border-[#23A6F0] w-[140px]"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-[#EBEBEB] px-4 py-2 text-sm text-[#737373] outline-none"
          >
            <option value="">Popularity</option>
            <option value="price:asc">Price: Low to High</option>
            <option value="price:desc">Price: High to Low</option>
            <option value="rating:asc">Rating: Low to High</option>
            <option value="rating:desc">Rating: High to Low</option>
          </select>
          <button
            onClick={() => {
              setCurrentPage(1);
              loadProducts(1);
            }}
            className="bg-[#23A6F0] text-white px-6 py-2 text-sm font-bold hover:bg-[#1a8cd1] transition-all"
          >
            Filter
          </button>
        </div>
      </div>

      {/* ======================== PRODUCT GRID / LIST ======================== */}
      <div className="container mx-auto px-6 md:px-32 pb-20">
        {/* Loading Spinner */}
        {fetchState === 'FETCHING' && (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#23A6F0] border-t-transparent"></div>
          </div>
        )}
        {fetchState === 'FAILED' && (
          <div className="flex justify-center py-20">
            <p className="text-red-500">Ürünler yüklenemedi.</p>
          </div>
        )}

        {/* Grid View */}
        {fetchState === 'FETCHED' && viewType === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {productList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* List View */}
        {fetchState === 'FETCHED' && viewType === 'list' && (
          <div className="flex flex-col gap-6">
            {productList.map((product) => (
              <div key={product.id} className="flex flex-row gap-6 border border-[#EBEBEB] rounded overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                <img
                  src={product?.images?.[0]?.url}
                  alt={product?.name}
                  className="w-[200px] h-[200px] object-cover flex-shrink-0"
                />
                <div className="flex flex-col justify-center gap-2 py-4 pr-6">
                  <h5 className="font-bold text-[#252B42] text-base">{product?.name}</h5>
                  <p className="text-[#737373] text-sm line-clamp-2">{product?.description}</p>
                  <span className="text-[#23856D] font-bold text-base">${product?.price}</span>
                  <div className="flex gap-2 mt-1">
                    <div className="w-4 h-4 rounded-full bg-[#23A6F0]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#23856D]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#E77C40]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#252B42]"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ======================== NO RESULTS ======================== */}
        {fetchState === 'FETCHED' && productList.length === 0 && (
          <div className="flex justify-center py-20">
            <p className="text-[#737373]">No products found.</p>
          </div>
        )}

        {/* ======================== PAGINATION ======================== */}
        {totalPages > 1 && fetchState === 'FETCHED' && (
          <div className="flex justify-center items-center gap-0 mt-16">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="px-4 py-3 border border-[#EBEBEB] text-[#737373] text-sm disabled:opacity-40 hover:border-[#23A6F0] hover:text-[#23A6F0] rounded-l"
            >
              First
            </button>

            {getPageNumbers().map((page, index) => {
              if (page === '...') {
                return (
                  <span key={`dots-${index}`} className="px-3 py-3 border border-[#EBEBEB] text-[#737373] text-sm">
                    ...
                  </span>
                );
              }
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-3 border text-sm ${
                    currentPage === page
                      ? 'bg-[#23A6F0] text-white border-[#23A6F0]'
                      : 'border-[#EBEBEB] text-[#737373] hover:border-[#23A6F0] hover:text-[#23A6F0]'
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-3 border border-[#EBEBEB] text-[#737373] text-sm disabled:opacity-40 hover:border-[#23A6F0] hover:text-[#23A6F0] rounded-r"
            >
              Next
            </button>
          </div>
        )}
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

export default ShopPage;