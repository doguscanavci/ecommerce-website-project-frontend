import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { removeFromCart, updateItemCount, toggleItemChecked } from '../store/actions/shoppingCartActions';

const ShoppingCartPage = () => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.shoppingCart.cart);

  const checkedItems = cart.filter((item) => item.checked);
  const totalPrice = checkedItems.reduce((sum, item) => sum + item.product.price * item.count, 0);
  const totalItemCount = checkedItems.reduce((sum, item) => sum + item.count, 0);
  const shippingCost = 29.99;
  const shippingDiscount = totalPrice >= 150 ? shippingCost : 0;
  const grandTotal = totalPrice + shippingCost - shippingDiscount;

  if (cart.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-32 font-['Montserrat'] gap-6">
        <ShoppingCart size={64} className="text-[#BDBDBD]" />
        <h2 className="text-[#252B42] text-2xl font-bold">Sepetiniz Boş</h2>
        <p className="text-[#737373] text-sm">Sepetinizde henüz ürün bulunmamaktadır.</p>
        <Link
          to="/shop"
          className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all"
        >
          Alışverişe Başla
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* ======================== PAGE HEADER & BREADCRUMB ======================== */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto px-6 md:px-32 py-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#252B42]">Sepetim ({cart.length} Ürün)</h2>
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="font-bold text-[#252B42]">Home</Link>
            <span className="text-[#BDBDBD]">›</span>
            <span className="text-[#737373]">Cart</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-32 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ======================== CART ITEMS ======================== */}
          <div className="flex-1 flex flex-col gap-4">

            {/* Table Header - Desktop */}
            <div className="hidden md:grid grid-cols-12 gap-4 items-center px-4 py-3 bg-[#FAFAFA] rounded-t text-[#252B42] font-bold text-sm">
              <div className="col-span-1"></div>
              <div className="col-span-5">Ürün</div>
              <div className="col-span-2 text-center">Fiyat</div>
              <div className="col-span-2 text-center">Adet</div>
              <div className="col-span-1 text-center">Toplam</div>
              <div className="col-span-1"></div>
            </div>

            {/* Cart Items */}
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-4 py-4 border border-[#EBEBEB] rounded hover:shadow-sm transition-shadow"
              >
                {/* Checkbox */}
                <div className="col-span-1 flex items-center justify-center">
                  <button
                    onClick={() => dispatch(toggleItemChecked(item.product.id))}
                    aria-label="Select item for checkout"
                    aria-pressed={item.checked}
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                      item.checked
                        ? 'bg-[#23A6F0] border-[#23A6F0] text-white'
                        : 'border-[#BDBDBD] text-transparent'
                    }`}
                  >
                    ✓
                  </button>
                </div>

                {/* Product Info */}
                <div className="col-span-5 flex items-center gap-4">
                  <img
                    src={item.product.images?.[0]?.url}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[#252B42] text-sm font-bold truncate">{item.product.name}</p>
                    <p className="text-[#737373] text-xs truncate">{item.product.description}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="col-span-2 text-center">
                  <span className="text-[#23A6F0] font-bold text-sm">${item.product.price.toFixed(2)}</span>
                </div>

                {/* Count Controls */}
                <div className="col-span-2 flex items-center justify-center gap-2">
                  <button
                    onClick={() => dispatch(updateItemCount(item.product.id, item.count - 1))}
                    disabled={item.count <= 1}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 flex items-center justify-center border border-[#EBEBEB] rounded text-[#737373] hover:border-[#23A6F0] hover:text-[#23A6F0] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-[#252B42] font-bold text-sm w-8 text-center">{item.count}</span>
                  <button
                    onClick={() => dispatch(updateItemCount(item.product.id, item.count + 1))}
                    // Eski localStorage öğelerinde stock olmayabilir: o zaman sınır yok
                    disabled={typeof item.product.stock === 'number' && item.count >= item.product.stock}
                    aria-label="Increase quantity"
                    className="w-8 h-8 flex items-center justify-center border border-[#EBEBEB] rounded text-[#737373] hover:border-[#23A6F0] hover:text-[#23A6F0] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Item Total */}
                <div className="col-span-1 text-center">
                  <span className="text-[#252B42] font-bold text-sm">${(item.product.price * item.count).toFixed(2)}</span>
                </div>

                {/* Remove */}
                <div className="col-span-1 flex items-center justify-center">
                  <button
                    onClick={() => dispatch(removeFromCart(item.product.id))}
                    aria-label="Remove item"
                    className="text-[#BDBDBD] hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ======================== ORDER SUMMARY ======================== */}
          <div className="w-full lg:w-[320px] flex-shrink-0">
            <div className="bg-[#FAFAFA] rounded-lg border border-[#EBEBEB] p-6 sticky top-6">
              <h3 className="text-[#252B42] font-bold text-lg mb-6">Sipariş Özeti</h3>

              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between text-[#737373]">
                  <span>Ürünlerin Toplamı</span>
                  <span className="text-[#252B42] font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#737373]">
                  <span>Kargo Toplam</span>
                  <span className="text-[#252B42] font-bold">${shippingCost.toFixed(2)}</span>
                </div>
                {shippingDiscount > 0 && (
                  <div className="flex justify-between text-[#737373]">
                    <span>$150 Üzeri Kargo Bedava</span>
                    <span className="text-[#23856D] font-bold">-${shippingDiscount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <hr className="border-[#EBEBEB] my-4" />

              <div className="flex justify-between items-center mb-6">
                <span className="text-[#252B42] font-bold text-base">Toplam</span>
                <span className="text-[#23A6F0] font-bold text-xl">${grandTotal.toFixed(2)}</span>
              </div>

              <p className="text-[#737373] text-xs mb-4">
                Seçili ürünler: {totalItemCount} adet ({checkedItems.length} ürün)
              </p>

              {checkedItems.length > 0 ? (
                <Link
                  to="/order"
                  className="block w-full bg-[#23A6F0] text-white py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all text-center"
                >
                  Siparişi Oluştur
                </Link>
              ) : (
                <button
                  disabled
                  className="w-full bg-[#23A6F0] text-white py-3 rounded-[5px] font-bold text-sm opacity-50 cursor-not-allowed"
                >
                  Siparişi Oluştur
                </button>
              )}

              <Link
                to="/shop"
                className="block text-center text-[#23A6F0] font-bold text-sm mt-4 hover:underline"
              >
                Alışverişe Devam Et
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;