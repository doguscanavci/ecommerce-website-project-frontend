import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import type { Product } from '../types/api';
import { genderToSlug, slugify } from '../utils/slug';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const categories = useAppSelector(state => state.product.categories);
  const originalPrice = (product?.price * 2).toFixed(2);

  // Find category for this product
  const category = categories.find(c => c.id === product?.category_id);
  const gender = category ? genderToSlug(category.gender) : 'kadin';
  const categoryName = category ? slugify(category.title) : 'general';
  const categoryId = category ? category.id : 0;
  const productSlug = slugify(product?.name || '');

  const productUrl = `/shop/${gender}/${categoryName}/${categoryId}/${productSlug}/${product?.id}`;

  return (
    <Link
      to={productUrl}
      className="flex flex-col items-center gap-4 group cursor-pointer"
    >
      <div className="w-full h-[427px] overflow-hidden">
        <img
          src={product?.images?.[0]?.url}
          alt={product?.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col items-center gap-2 px-4 pb-4">
        <h5 className="font-bold text-[#252B42] text-base text-center">{product?.name}</h5>
        <p className="text-[#737373] font-bold text-sm text-center line-clamp-2">{product?.description}</p>

        <div className="flex gap-2 font-bold text-base mt-1">
          <span className="text-[#BDBDBD]">${originalPrice}</span>
          <span className="text-[#23856D]">${product?.price}</span>
        </div>

        <div className="flex gap-2 mt-2">
          <div className="w-4 h-4 rounded-full bg-[#23A6F0]"></div>
          <div className="w-4 h-4 rounded-full bg-[#23856D]"></div>
          <div className="w-4 h-4 rounded-full bg-[#E77C40]"></div>
          <div className="w-4 h-4 rounded-full bg-[#252B42]"></div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;