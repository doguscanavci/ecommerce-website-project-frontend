import { useEffect, useState } from 'react';
import { useParams, useHistory, Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye, ArrowLeft } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchProducts, fetchProductDetail } from '../store/actions/productActions';
import { addToCart, setCartOpen } from '../store/actions/shoppingCartActions';
import { FaHooli, FaLyft, FaStripe, FaAws, FaRedditAlien, FaLeaf } from 'react-icons/fa';

// URL parametreleri her zaman string gelir. Bu sayfa yalnızca
// /shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId rotasından açılıyor, productId hep var.
// (Eski /product/:id rotası hiçbir yerden kullanılmadığı ve productId vermediği için kaldırıldı.)
interface ProductDetailParams {
  productId: string;
}

const ProductDetailPage = () => {
  const { productId } = useParams<ProductDetailParams>();
  const dispatch = useAppDispatch();
  const history = useHistory();

  const { currentProduct, detailFetchState, productList } = useAppSelector(state => state.product);

  const [activeTab, setActiveTab] = useState('description');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Ürün değişince seçili görseli başa al: effect yerine render sırasında (ShopPage'deki prevCategoryId gibi)
  const [prevProductId, setPrevProductId] = useState(productId);
  if (productId !== prevProductId) {
    setPrevProductId(productId);
    setSelectedImageIndex(0);
  }

  useEffect(() => {
    if (productList.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, productList.length]);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductDetail(productId));
    }
  }, [dispatch, productId]);

  const handleAddToCart = () => {
    if (!currentProduct || currentProduct.stock <= 0) return; // stokta yoksa sepete eklenmez
    dispatch(addToCart(currentProduct));
    dispatch(setCartOpen(true));
  };

  if (detailFetchState === 'FETCHING' || !currentProduct) {
    return (
      <div className="flex flex-col justify-center items-center py-40 gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#23A6F0] border-t-transparent"></div>
        <p className="text-[#737373] font-medium text-sm">Product details loading...</p>
      </div>
    );
  }

  if (detailFetchState === 'FAILED') {
    return (
      <div className="flex flex-col justify-center items-center py-40 gap-4">
        <p className="text-red-500 font-bold">Failed to load product details.</p>
        <button onClick={() => history.goBack()} className="flex items-center gap-2 text-[#23A6F0] font-bold">
          <ArrowLeft size={16} /> Go Back
        </button>
      </div>
    );
  }

  const images = currentProduct.images || [];
  const stars = '★★★★☆';

  const handlePrevImage = () => {
    setSelectedImageIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* Breadcrumb */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto gap-4 px-6 md:px-32 py-6 flex flex-col md:flex-row md:justify-between items-center">
          <button
            onClick={() => history.goBack()}
            className="flex items-center gap-2 text-sm font-bold text-[#737373] hover:text-[#23A6F0] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Shop</span>
          </button>

          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="font-bold text-[#252B42]">Home</Link>
            <span className="text-[#BDBDBD]">›</span>
            <Link to="/shop" className="text-[#BDBDBD] hover:text-[#252B42]">Shop</Link>
            <span className="text-[#BDBDBD]">›</span>
            <span className="text-[#737373] font-medium max-w-[200px] truncate">{currentProduct.name}</span>
          </div>
        </div>
      </div>

      {/* Product Hero */}
      <div className="bg-[#FAFAFA] w-full pb-12">
        <div className="container mx-auto px-6 md:px-32">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Product Image Slider */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="relative w-full h-[450px] overflow-hidden rounded bg-white shadow-sm flex items-center justify-center">
                {images.length > 0 ? (
                  <img
                    src={images[selectedImageIndex]?.url}
                    alt={currentProduct.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-[#BDBDBD]">No Image Available</div>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      aria-label="Previous image"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#252B42]/20 hover:bg-[#252B42]/50 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl font-light transition-all select-none"
                    >
                      ‹
                    </button>
                    <button
                      onClick={handleNextImage}
                      aria-label="Next image"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#252B42]/20 hover:bg-[#252B42]/50 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl font-light transition-all select-none"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              <div className="flex gap-3 flex-wrap">
                {images.map((img, idx) => (
                  <button
                    key={img.index || idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    aria-label={`Show image ${idx + 1}`}
                    aria-pressed={selectedImageIndex === idx}
                    className={`w-20 h-20 overflow-hidden rounded border-2 bg-white ${
                      selectedImageIndex === idx ? 'border-[#23A6F0]' : 'border-transparent'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 flex flex-col gap-4 py-4">
              <h2 className="text-[#252B42] text-xl font-medium">{currentProduct.name}</h2>

              <div className="flex items-center gap-2">
                <span className="text-yellow-400 text-lg">{stars}</span>
                <span className="text-[#737373] text-sm font-bold">{currentProduct.rating} ({currentProduct.sell_count} sold)</span>
              </div>

              <h3 className="text-[#252B42] text-2xl font-bold">${currentProduct.price}</h3>

              <div className="flex items-center gap-2 text-sm font-bold">
                <span className="text-[#737373]">Availability :</span>
                <span className={currentProduct.stock > 0 ? 'text-[#23A6F0]' : 'text-red-500'}>
                  {currentProduct.stock > 0 ? `In Stock (${currentProduct.stock})` : 'Out of Stock'}
                </span>
              </div>

              <p className="text-[#737373] text-sm leading-relaxed mt-4">
                {currentProduct.description}
              </p>

              <hr className="border-[#EBEBEB] my-4" />

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#23A6F0] cursor-pointer hover:scale-110 transition-transform"></div>
                <div className="w-8 h-8 rounded-full bg-[#23856D] cursor-pointer hover:scale-110 transition-transform"></div>
                <div className="w-8 h-8 rounded-full bg-[#E77C40] cursor-pointer hover:scale-110 transition-transform"></div>
                <div className="w-8 h-8 rounded-full bg-[#252B42] cursor-pointer hover:scale-110 transition-transform"></div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={handleAddToCart}
                  disabled={currentProduct.stock <= 0}
                  className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all disabled:bg-[#BDBDBD] disabled:cursor-not-allowed"
                >
                  Add to Cart
                </button>
                <button className="border border-[#E8E8E8] rounded-full p-3 hover:border-[#23A6F0] transition-all group">
                  <Heart size={18} className="text-[#252B42] group-hover:text-[#23A6F0]" />
                </button>
                <button
                  onClick={handleAddToCart}
                  disabled={currentProduct.stock <= 0}
                  aria-label="Add to cart"
                  className="border border-[#E8E8E8] rounded-full p-3 hover:border-[#23A6F0] transition-all group disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <ShoppingCart size={18} className="text-[#252B42] group-hover:text-[#23A6F0]" />
                </button>
                <button className="border border-[#E8E8E8] rounded-full p-3 hover:border-[#23A6F0] transition-all group">
                  <Eye size={18} className="text-[#252B42] group-hover:text-[#23A6F0]" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container mx-auto px-6 md:px-32 py-12">
        <div className="flex justify-center gap-8 border-b border-[#EBEBEB] pb-4 mb-8">
          {['description', 'additional', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-bold capitalize transition-all ${
                activeTab === tab ? 'text-[#252B42] border-b-2 border-[#252B42] pb-4 -mb-[17px]' : 'text-[#737373]'
              }`}
            >
              {tab === 'reviews' ? 'Reviews (10)' : tab === 'additional' ? 'Additional Information' : tab}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="w-full h-[300px] overflow-hidden rounded bg-white">
              <img
                src={images[0]?.url}
                alt={currentProduct.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-6">
              <h4 className="text-[#252B42] text-xl font-bold">Product Specifications</h4>
              <p className="text-[#737373] text-sm leading-relaxed">
                {currentProduct.description}. Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <h4 className="text-[#252B42] text-xl font-bold">Features & Care</h4>
              <ul className="flex flex-col gap-3 text-[#737373] text-sm">
                <li className="flex items-center gap-2"><span className="text-[#23A6F0] font-bold">›</span> High quality material structure</li>
                <li className="flex items-center gap-2"><span className="text-[#23A6F0] font-bold">›</span> Durable stitching and detailing</li>
                <li className="flex items-center gap-2"><span className="text-[#23A6F0] font-bold">›</span> Store ID Reference: {currentProduct.store_id}</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'additional' && (
          <div className="text-[#737373] text-sm">
            <p>Category ID: {currentProduct.category_id}</p>
            <p>Product ID: {currentProduct.id}</p>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="text-[#737373] text-sm">
            <p>Product Rating: {currentProduct.rating} / 5 based on buyers feedback.</p>
          </div>
        )}
      </div>

      {/* Bestseller Products */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto px-6 md:px-32 py-12">
          <h3 className="text-[#252B42] text-2xl font-bold uppercase mb-8">BESTSELLER PRODUCTS</h3>
          <hr className="border-[#EBEBEB] mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {productList.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>

      {/* Brand Logos */}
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