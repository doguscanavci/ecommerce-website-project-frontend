import { useEffect, useState } from 'react';
import { Link, Redirect } from 'react-router-dom';
import { ChevronDown, ChevronUp, Package, ShoppingBag } from 'lucide-react';
import api from '../api/axiosInstance';
import { useAppSelector } from '../store/hooks';
import type { Order } from '../types/api';

const maskCardNo = (cardNo: string) => {
  const str = String(cardNo);
  if (str.length < 8) return str;
  return str.slice(0, 4) + ' **** **** ' + str.slice(-4);
};

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

const PreviousOrdersPage = () => {
  const user = useAppSelector((state) => state.client.user);
  const authChecked = useAppSelector((state) => state.client.authChecked);
  const isLoggedIn = user && user.email;

  const [orders, setOrders] = useState<Order[]>([]);
  // true ile başlıyor; siparişler yalnızca aşağıdaki effect'te çekildiği için ayrıca setLoading(true) gerekmiyor
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);

  // [isLoggedIn]: sayfa yenilenince kullanıcı verifyToken ile SONRADAN yüklenir; o an siparişler çekilsin.
  // setState'ler yalnızca .then/.catch/.finally içinde (effect gövdesinde senkron setState yok).
  // ignore: effect yeniden çalışır veya sayfa kapanırsa eski isteğin sonucu state'e yazılmasın.
  useEffect(() => {
    if (!isLoggedIn) return;
    let ignore = false;
    api
      .get<Order[]>('/order')
      .then((res) => {
        // Backend her zaman dizi döndürüyor; Object.values kısmı hiç çalışmıyor (bilinen ölü kod).
        // Davranışı korumak için silmek yerine tipini veriyoruz.
        const data = Array.isArray(res.data) ? res.data : Object.values<Order>(res.data);
        if (!ignore) setOrders(data);
      })
      .catch((err) => {
        console.error('Failed to fetch orders:', err);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [isLoggedIn]);

  // Açılıştaki token kontrolü bitmeden yönlendirme yapma (yenilemede /login'e atılmayı önler)
  if (!authChecked) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#23A6F0] border-t-transparent"></div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Redirect to="/login" />;
  }


  const toggleExpand = (orderId: number) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* Header */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto px-6 md:px-32 py-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#252B42]">Siparişlerim</h2>
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="font-bold text-[#252B42]">Home</Link>
            <span className="text-[#BDBDBD]">›</span>
            <span className="text-[#737373]">Orders</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-32 py-8">

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#23A6F0] border-t-transparent"></div>
          </div>
        )}

        {/* Empty */}
        {!loading && orders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-6">
            <ShoppingBag size={64} className="text-[#BDBDBD]" />
            <h3 className="text-[#252B42] text-xl font-bold">Henüz siparişiniz yok</h3>
            <Link to="/shop" className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all">
              Alışverişe Başla
            </Link>
          </div>
        )}

        {/* Orders List */}
        {!loading && orders.length > 0 && (
          <div className="flex flex-col gap-4">

            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-[#FAFAFA] rounded text-[#252B42] font-bold text-sm">
              <div className="col-span-1">Sipariş No</div>
              <div className="col-span-3">Tarih</div>
              <div className="col-span-2">Ürün Sayısı</div>
              <div className="col-span-2">Toplam</div>
              <div className="col-span-3">Kart</div>
              <div className="col-span-1"></div>
            </div>

            {orders.map((order) => {
              const isExpanded = expandedOrderId === order.id;
              const totalProducts = order.products?.reduce((sum, p) => sum + (p.count || 1), 0) || 0;

              return (
                <div key={order.id} className="border border-[#EBEBEB] rounded-lg overflow-hidden">
                  {/* Order Row */}
                  <div
                    onClick={() => toggleExpand(order.id)}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 cursor-pointer hover:bg-[#FAFAFA] transition-colors items-center"
                  >
                    <div className="col-span-1">
                      <span className="md:hidden text-[#737373] text-xs font-bold">Sipariş No </span>
                      <span className="text-[#252B42] font-bold text-sm">#{order.id}</span>
                    </div>
                    <div className="col-span-3">
                      <span className="md:hidden text-[#737373] text-xs font-bold">Tarih: </span>
                      <span className="text-[#737373] text-sm">{formatDate(order.order_date)}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="md:hidden text-[#737373] text-xs font-bold">Ürün: </span>
                      <span className="text-[#737373] text-sm">{totalProducts} ürün</span>
                    </div>
                    <div className="col-span-2">
                      <span className="md:hidden text-[#737373] text-xs font-bold">Toplam: </span>
                      <span className="text-[#23A6F0] font-bold text-sm">${Number(order.price).toFixed(2)}</span>
                    </div>
                    <div className="col-span-3">
                      <span className="md:hidden text-[#737373] text-xs font-bold">Kart: </span>
                      <span className="text-[#737373] text-sm">{maskCardNo(order.card_no)}</span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      {isExpanded ? <ChevronUp size={20} className="text-[#23A6F0]" /> : <ChevronDown size={20} className="text-[#737373]" />}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-[#EBEBEB] bg-[#FAFAFA] px-6 py-4">
                      <div className="flex items-center gap-2 mb-4">
                        <Package size={18} className="text-[#23A6F0]" />
                        <h4 className="text-[#252B42] font-bold text-sm">Sipariş Detayı</h4>
                      </div>

                      {/* Order Info */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-sm">
                        <div>
                          <p className="text-[#737373]">Sipariş Tarihi</p>
                          <p className="text-[#252B42] font-bold">{formatDate(order.order_date)}</p>
                        </div>
                        <div>
                          <p className="text-[#737373]">Ödeme</p>
                          <p className="text-[#252B42] font-bold">{order.card_name} - {maskCardNo(order.card_no)}</p>
                          <p className="text-[#737373] text-xs">{String(order.card_expire_month).padStart(2, '0')}/{order.card_expire_year}</p>
                        </div>
                        <div>
                          <p className="text-[#737373]">Toplam Tutar</p>
                          <p className="text-[#23A6F0] font-bold text-lg">${Number(order.price).toFixed(2)}</p>
                        </div>
                      </div>

                      {/* Products */}
                      <div className="flex flex-col gap-3">
                        {order.products?.map((product, idx) => (
                          <div key={`${order.id}-${product.id}-${idx}`} className="flex items-center gap-4 bg-white rounded-lg p-3 border border-[#EBEBEB]">
                            <img
                              src={product.images?.[0]?.url}
                              alt={product.name}
                              className="w-16 h-16 object-cover rounded flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-[#252B42] font-bold text-sm truncate">{product.name}</p>
                              <p className="text-[#737373] text-xs truncate">{product.description}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-[#252B42] font-bold text-sm">${Number(product.price).toFixed(2)}</p>
                              <p className="text-[#737373] text-xs">x{product.count || 1}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviousOrdersPage;