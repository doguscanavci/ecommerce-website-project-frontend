import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, Redirect } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Plus, Trash2, X, Loader2, User, Phone, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import api from '../api/axiosInstance';
import { setAddress, setPayment, setCart } from '../store/actions/shoppingCartActions';

const CITIES = [
  'Adana','Adıyaman','Afyonkarahisar','Ağrı','Amasya','Ankara','Antalya','Artvin',
  'Aydın','Balıkesir','Bilecik','Bingöl','Bitlis','Bolu','Burdur','Bursa','Çanakkale',
  'Çankırı','Çorum','Denizli','Diyarbakır','Edirne','Elazığ','Erzincan','Erzurum',
  'Eskişehir','Gaziantep','Giresun','Gümüşhane','Hakkari','Hatay','Isparta','Mersin',
  'İstanbul','İzmir','Kars','Kastamonu','Kayseri','Kırklareli','Kırşehir','Kocaeli',
  'Konya','Kütahya','Malatya','Manisa','Kahramanmaraş','Mardin','Muğla','Muş',
  'Nevşehir','Niğde','Ordu','Rize','Sakarya','Samsun','Siirt','Sinop','Sivas',
  'Tekirdağ','Tokat','Trabzon','Tunceli','Şanlıurfa','Uşak','Van','Yozgat',
  'Zonguldak','Aksaray','Bayburt','Karaman','Kırıkkale','Batman','Şırnak','Bartın',
  'Ardahan','Iğdır','Yalova','Karabük','Kilis','Osmaniye','Düzce'
];

const maskCardNo = (cardNo) => {
  if (!cardNo || cardNo.length < 8) return cardNo;
  return cardNo.slice(0, 4) + ' **** **** ' + cardNo.slice(-4);
};

const CreateOrderPage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.client.user);
  const cart = useSelector((state) => state.shoppingCart.cart);
  const selectedAddress = useSelector((state) => state.shoppingCart.address);
  const selectedPaymentData = useSelector((state) => state.shoppingCart.payment);
  const isLoggedIn = user && user.email;

  const [step, setStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderSubmitting, setOrderSubmitting] = useState(false);

  // Address state
  const [addresses, setAddresses] = useState([]);
  const [addressLoading, setAddressLoading] = useState(true);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [addressSubmitting, setAddressSubmitting] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(selectedAddress?.id || null);

  // Card state
  const [cards, setCards] = useState([]);
  const [cardLoading, setCardLoading] = useState(true);
  const [showCardForm, setShowCardForm] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [cardSubmitting, setCardSubmitting] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState(selectedPaymentData?.id || null);
  const [ccv, setCcv] = useState('');

  const addressForm = useForm();
  const cardForm = useForm();

  const fetchAddresses = async () => {
  setAddressLoading(true);
  try {
    const res = await api.get('/user/address');
    const data = Array.isArray(res.data) ? res.data : Object.values(res.data);
      setAddresses(data);
      if (!selectedAddressId && data.length > 0) {
        setSelectedAddressId(data[0].id);
        dispatch(setAddress(data[0]));
      }
    } catch (err) { console.error(err); }
    finally { setAddressLoading(false); }
  };

  const fetchCards = async () => {
    setCardLoading(true);
    try {
      const res = await api.get('/user/card');
      const data = Array.isArray(res.data) ? res.data : Object.values(res.data);
      setCards(data);
      if (!selectedCardId && data.length > 0) { setSelectedCardId(data[0].id); dispatch(setPayment(data[0])); }
    } catch (err) { console.error(err); }
    finally { setCardLoading(false); }
  };

  
  useEffect(() => {
    if (isLoggedIn) {
      fetchAddresses();
      fetchCards();
    }
  }, []);

  if (!isLoggedIn) {
    return <Redirect to="/login" />;
  }


  {/* ======================== ADDRESS ======================== */}

  const handleSelectAddress = (addr) => { setSelectedAddressId(addr.id); dispatch(setAddress(addr)); };

  const handleEditAddress = (addr) => {
    setEditingAddress(addr);
    Object.entries(addr).forEach(([k, v]) => { if (k !== 'id' && k !== 'user_id') addressForm.setValue(k, v || ''); });
    setShowAddressForm(true);
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm('Bu adresi silmek istediğinize emin misiniz?')) return;
    try { await api.delete(`/user/address/${id}`); toast.success('Adres silindi'); if (selectedAddressId === id) { setSelectedAddressId(null); dispatch(setAddress({})); } fetchAddresses(); }
    catch { toast.error('Adres silinemedi'); }
  };

  const handleAddNewAddress = () => {
    setEditingAddress(null);
    addressForm.reset({ title: '', name: '', surname: '', phone: '', city: '', district: '', neighborhood: '', address: '' });
    setShowAddressForm(true);
  };

  const onAddressSubmit = async (data) => {
    setAddressSubmitting(true);
    try {
      if (editingAddress) { await api.put('/user/address', { id: editingAddress.id, ...data }); toast.success('Adres güncellendi'); }
      else { await api.post('/user/address', data); toast.success('Adres eklendi'); }
      setShowAddressForm(false); setEditingAddress(null); addressForm.reset(); fetchAddresses();
    } catch (err) { toast.error(err.response?.data?.message || 'İşlem başarısız'); }
    finally { setAddressSubmitting(false); }
  };

  {/* ======================== CARD ======================== */}

  const handleSelectCard = (card) => { setSelectedCardId(card.id); dispatch(setPayment(card)); };

  const handleEditCard = (card) => {
    setEditingCard(card);
    cardForm.setValue('card_no', card.card_no);
    cardForm.setValue('expire_month', card.expire_month);
    cardForm.setValue('expire_year', card.expire_year);
    cardForm.setValue('name_on_card', card.name_on_card);
    setShowCardForm(true);
  };

  const handleDeleteCard = async (id) => {
    if (!window.confirm('Bu kartı silmek istediğinize emin misiniz?')) return;
    try { await api.delete(`/user/card/${id}`); toast.success('Kart silindi'); if (selectedCardId === id) { setSelectedCardId(null); dispatch(setPayment({})); } fetchCards(); }
    catch { toast.error('Kart silinemedi'); }
  };

  const handleAddNewCard = () => {
    setEditingCard(null);
    cardForm.reset({ card_no: '', expire_month: '', expire_year: '', name_on_card: '' });
    setShowCardForm(true);
  };

  const onCardSubmit = async (data) => {
    setCardSubmitting(true);
    const payload = { ...data, expire_month: Number(data.expire_month), expire_year: Number(data.expire_year) };
    try {
      if (editingCard) { await api.put('/user/card', { id: editingCard.id, ...payload }); toast.success('Kart güncellendi'); }
      else { await api.post('/user/card', payload); toast.success('Kart eklendi'); }
      setShowCardForm(false); setEditingCard(null); cardForm.reset(); fetchCards();
    } catch (err) { toast.error(err.response?.data?.message || 'İşlem başarısız'); }
    finally { setCardSubmitting(false); }
  };

  {/* ======================== COMPLETE ORDER ======================== */}

  const handleCompleteOrder = async () => {
    const selectedCard = cards.find(c => c.id === selectedCardId);
    if (!selectedAddressId || !selectedCard) {
      toast.error('Adres ve kart seçimi yapınız');
      return;
    }
    if (!ccv || ccv.length < 3) {
      toast.error('CVV giriniz (3 haneli)');
      return;
    }

    const checkedItems = cart.filter(item => item.checked);
    if (checkedItems.length === 0) {
      toast.error('Sepetinizde seçili ürün yok');
      return;
    }

    const totalPrice = checkedItems.reduce((sum, item) => sum + item.product.price * item.count, 0);

    const orderPayload = {
      address_id: selectedAddressId,
      order_date: new Date().toISOString(),
      card_no: Number(selectedCard.card_no),
      card_name: selectedCard.name_on_card,
      card_expire_month: selectedCard.expire_month,
      card_expire_year: selectedCard.expire_year,
      card_ccv: Number(ccv),
      price: Number(totalPrice.toFixed(2)),
      products: checkedItems.map(item => ({
        product_id: item.product.id,
        count: item.count,
        detail: item.product.name,
      })),
    };

    setOrderSubmitting(true);
    try {
      await api.post('/order', orderPayload);
      // Reset cart and payment
      dispatch(setCart([]));
      dispatch(setAddress({}));
      dispatch(setPayment({}));
      setOrderComplete(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Sipariş oluşturulamadı');
    } finally {
      setOrderSubmitting(false);
    }
  };

  const inputClass = (hasError) =>
    `w-full px-4 py-3 border rounded-[5px] text-sm text-[#252B42] outline-none transition-all focus:border-[#23A6F0] focus:ring-1 focus:ring-[#23A6F0] ${
      hasError ? 'border-red-400 bg-red-50' : 'border-[#E6E6E6] bg-white'
    }`;

  const currentYear = new Date().getFullYear();

  {/* ======================== ORDER COMPLETE SCREEN ======================== */}
  
  if (orderComplete) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-32 font-['Montserrat'] gap-6">
        <CheckCircle size={80} className="text-[#23856D]" />
        <h2 className="text-[#252B42] text-3xl font-bold">Tebrikler!</h2>
        <p className="text-[#737373] text-base text-center max-w-md">
          Siparişiniz başarıyla oluşturuldu. Siparişiniz en kısa sürede hazırlanıp kargoya verilecektir.
        </p>
        <div className="flex gap-4 mt-4">
          <Link to="/shop" className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] transition-all">
            Alışverişe Devam Et
          </Link>
          <Link to="/" className="border border-[#23A6F0] text-[#23A6F0] px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#23A6F0] hover:text-white transition-all">
            Ana Sayfa
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col font-['Montserrat']">

      {/* Header */}
      <div className="bg-[#FAFAFA] w-full">
        <div className="container mx-auto px-6 md:px-32 py-6">
          <div className="flex items-center gap-2 text-sm mb-4">
            <Link to="/" className="font-bold text-[#252B42]">Home</Link>
            <span className="text-[#BDBDBD]">›</span>
            <Link to="/cart" className="text-[#BDBDBD] hover:text-[#252B42]">Cart</Link>
            <span className="text-[#BDBDBD]">›</span>
            <span className="text-[#737373]">Create Order</span>
          </div>

          <div className="flex gap-4">
            <button onClick={() => setStep(1)}
              className={`flex-1 rounded-lg p-4 text-left transition-all ${step === 1 ? 'bg-[#23A6F0] text-white' : 'bg-white border border-[#EBEBEB] text-[#737373]'}`}>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">1</span>
                <div>
                  <p className="font-bold text-sm">Adres Bilgileri</p>
                  <p className="text-xs opacity-80">{selectedAddressId ? addresses.find(a => a.id === selectedAddressId)?.title || 'Seçildi' : 'Teslimat adresi seçin'}</p>
                </div>
              </div>
            </button>
            <button onClick={() => selectedAddressId && setStep(2)}
              className={`flex-1 rounded-lg p-4 text-left transition-all ${step === 2 ? 'bg-[#23A6F0] text-white' : 'bg-white border border-[#EBEBEB] text-[#737373]'} ${!selectedAddressId ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">2</span>
                <div>
                  <p className="font-bold text-sm">Ödeme Seçenekleri</p>
                  <p className="text-xs opacity-80">Kart bilgilerini girin</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-32 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">

            {/* STEP 1: ADDRESS */}
            {step === 1 && (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[#252B42] text-xl font-bold">Teslimat Adresi</h2>
                  <button onClick={handleAddNewAddress} className="flex items-center gap-2 bg-[#23A6F0] text-white px-4 py-2 rounded-[5px] text-sm font-bold hover:bg-[#1a8cd1]">
                    <Plus size={16} /> Yeni Adres Ekle
                  </button>
                </div>

                {showAddressForm && (
                  <div className="bg-white border border-[#EBEBEB] rounded-lg p-6 mb-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-[#252B42] font-bold text-base">{editingAddress ? 'Adresi Düzenle' : 'Yeni Adres Ekle'}</h3>
                      <button onClick={() => { setShowAddressForm(false); setEditingAddress(null); }} className="text-[#737373] hover:text-[#252B42]"><X size={20} /></button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Adres Başlığı</label><input type="text" placeholder="Ev, İş" className={inputClass(addressForm.formState.errors.title)} {...addressForm.register('title', { required: 'Gerekli' })} /></div>
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Ad</label><input type="text" className={inputClass(addressForm.formState.errors.name)} {...addressForm.register('name', { required: 'Gerekli' })} /></div>
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Soyad</label><input type="text" className={inputClass(addressForm.formState.errors.surname)} {...addressForm.register('surname', { required: 'Gerekli' })} /></div>
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Telefon</label><input type="tel" placeholder="05XXXXXXXXX" className={inputClass(addressForm.formState.errors.phone)} {...addressForm.register('phone', { required: 'Gerekli' })} /></div>
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">İl</label><select className={inputClass(addressForm.formState.errors.city)} {...addressForm.register('city', { required: 'Gerekli' })}><option value="">İl Seçiniz</option>{CITIES.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">İlçe</label><input type="text" className={inputClass(addressForm.formState.errors.district)} {...addressForm.register('district', { required: 'Gerekli' })} /></div>
                      <div className="md:col-span-2"><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Mahalle</label><input type="text" className={inputClass(addressForm.formState.errors.neighborhood)} {...addressForm.register('neighborhood', { required: 'Gerekli' })} /></div>
                      <div className="md:col-span-2"><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Adres Detayı</label><textarea rows={3} className={inputClass(false)} {...addressForm.register('address')} /></div>
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                      <button onClick={() => { setShowAddressForm(false); setEditingAddress(null); }} className="px-6 py-2 border border-[#EBEBEB] text-[#737373] rounded-[5px] text-sm font-bold">İptal</button>
                      <button onClick={addressForm.handleSubmit(onAddressSubmit)} disabled={addressSubmitting} className="px-6 py-2 bg-[#23A6F0] text-white rounded-[5px] text-sm font-bold disabled:opacity-60 flex items-center gap-2">
                        {addressSubmitting && <Loader2 size={16} className="animate-spin" />}{editingAddress ? 'Güncelle' : 'Kaydet'}
                      </button>
                    </div>
                  </div>
                )}

                {addressLoading ? (
                  <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-10 w-10 border-4 border-[#23A6F0] border-t-transparent"></div></div>
                ) : addresses.length === 0 ? (
                  <div className="text-center py-12 text-[#737373]"><MapPin size={48} className="mx-auto mb-4 text-[#BDBDBD]" /><p className="font-bold">Kayıtlı adresiniz yok</p></div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <div key={addr.id} onClick={() => handleSelectAddress(addr)}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${selectedAddressId === addr.id ? 'border-[#23A6F0] bg-[#F0F8FF] shadow-sm' : 'border-[#EBEBEB] hover:border-[#23A6F0]'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedAddressId === addr.id ? 'border-[#23A6F0]' : 'border-[#BDBDBD]'}`}>
                              {selectedAddressId === addr.id && <div className="w-3 h-3 rounded-full bg-[#23A6F0]"></div>}
                            </div>
                            <span className="text-[#252B42] font-bold text-sm">{addr.title}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={(e) => { e.stopPropagation(); handleEditAddress(addr); }} className="text-[#737373] hover:text-[#23A6F0] text-xs font-bold underline">Düzenle</button>
                            <button onClick={(e) => { e.stopPropagation(); handleDeleteAddress(addr.id); }} className="text-[#737373] hover:text-red-500"><Trash2 size={14} /></button>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-[#252B42] font-medium mb-1"><User size={14} className="text-[#23A6F0]" /><span>{addr.name} {addr.surname}</span></div>
                        <div className="flex items-center gap-2 text-sm text-[#737373] mb-2"><Phone size={14} /><span>{addr.phone}</span></div>
                        <p className="text-[#737373] text-xs">{addr.neighborhood}, {addr.district} / {addr.city}{addr.address && ` - ${addr.address}`}</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* STEP 2: CREDIT CARD */}
            {step === 2 && (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[#252B42] text-xl font-bold">Kart Bilgileri</h2>
                  <button onClick={handleAddNewCard} className="flex items-center gap-2 bg-[#23A6F0] text-white px-4 py-2 rounded-[5px] text-sm font-bold hover:bg-[#1a8cd1]">
                    <Plus size={16} /> Yeni Kart Ekle
                  </button>
                </div>

                {showCardForm && (
                  <div className="bg-white border border-[#EBEBEB] rounded-lg p-6 mb-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-[#252B42] font-bold text-base">{editingCard ? 'Kartı Düzenle' : 'Yeni Kart Ekle'}</h3>
                      <button onClick={() => { setShowCardForm(false); setEditingCard(null); }} className="text-[#737373] hover:text-[#252B42]"><X size={20} /></button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2"><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Kart Numarası</label><input type="text" maxLength={16} placeholder="1234123412341234" className={inputClass(cardForm.formState.errors.card_no)} {...cardForm.register('card_no', { required: 'Gerekli', pattern: { value: /^\d{16}$/, message: '16 hane' } })} />{cardForm.formState.errors.card_no && <p className="text-red-500 text-xs mt-1">{cardForm.formState.errors.card_no.message}</p>}</div>
                      <div className="md:col-span-2"><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Kart Üzerindeki İsim</label><input type="text" className={inputClass(cardForm.formState.errors.name_on_card)} {...cardForm.register('name_on_card', { required: 'Gerekli' })} /></div>
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Ay</label><select className={inputClass(cardForm.formState.errors.expire_month)} {...cardForm.register('expire_month', { required: 'Gerekli' })}><option value="">Ay</option>{Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, '0')}</option>)}</select></div>
                      <div><label className="text-[#252B42] font-bold text-sm mb-1.5 block">Yıl</label><select className={inputClass(cardForm.formState.errors.expire_year)} {...cardForm.register('expire_year', { required: 'Gerekli' })}><option value="">Yıl</option>{Array.from({ length: 15 }, (_, i) => <option key={currentYear + i} value={currentYear + i}>{currentYear + i}</option>)}</select></div>
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                      <button onClick={() => { setShowCardForm(false); setEditingCard(null); }} className="px-6 py-2 border border-[#EBEBEB] text-[#737373] rounded-[5px] text-sm font-bold">İptal</button>
                      <button onClick={cardForm.handleSubmit(onCardSubmit)} disabled={cardSubmitting} className="px-6 py-2 bg-[#23A6F0] text-white rounded-[5px] text-sm font-bold disabled:opacity-60 flex items-center gap-2">
                        {cardSubmitting && <Loader2 size={16} className="animate-spin" />}{editingCard ? 'Güncelle' : 'Kaydet'}
                      </button>
                    </div>
                  </div>
                )}

                {cardLoading ? (
                  <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-10 w-10 border-4 border-[#23A6F0] border-t-transparent"></div></div>
                ) : cards.length === 0 ? (
                  <div className="text-center py-12 text-[#737373]"><CreditCard size={48} className="mx-auto mb-4 text-[#BDBDBD]" /><p className="font-bold">Kayıtlı kartınız yok</p></div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                      {cards.map((card) => (
                        <div key={card.id} onClick={() => handleSelectCard(card)}
                          className={`border rounded-lg p-5 cursor-pointer transition-all ${selectedCardId === card.id ? 'border-[#23A6F0] bg-[#F0F8FF] shadow-sm' : 'border-[#EBEBEB] hover:border-[#23A6F0]'}`}>
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedCardId === card.id ? 'border-[#23A6F0]' : 'border-[#BDBDBD]'}`}>
                                {selectedCardId === card.id && <div className="w-3 h-3 rounded-full bg-[#23A6F0]"></div>}
                              </div>
                              <CreditCard size={20} className="text-[#23A6F0]" />
                            </div>
                            <div className="flex items-center gap-2">
                              <button onClick={(e) => { e.stopPropagation(); handleEditCard(card); }} className="text-[#737373] hover:text-[#23A6F0] text-xs font-bold underline">Düzenle</button>
                              <button onClick={(e) => { e.stopPropagation(); handleDeleteCard(card.id); }} className="text-[#737373] hover:text-red-500"><Trash2 size={14} /></button>
                            </div>
                          </div>
                          <p className="text-[#252B42] font-bold text-base tracking-wider mb-2">{maskCardNo(card.card_no)}</p>
                          <div className="flex justify-between text-sm">
                            <span className="text-[#737373]">{card.name_on_card}</span>
                            <span className="text-[#737373]">{String(card.expire_month).padStart(2, '0')}/{card.expire_year}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* CVV Input */}
                    {selectedCardId && (
                      <div className="max-w-[200px]">
                        <label className="text-[#252B42] font-bold text-sm mb-1.5 block">CVV</label>
                        <input
                          type="text"
                          maxLength={4}
                          placeholder="123"
                          value={ccv}
                          onChange={(e) => setCcv(e.target.value.replace(/\D/g, ''))}
                          className={inputClass(false)}
                        />
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="w-full lg:w-[320px] flex-shrink-0">
            <div className="bg-[#FAFAFA] rounded-lg border border-[#EBEBEB] p-6 sticky top-6">
              <h3 className="text-[#252B42] font-bold text-lg mb-6">Sipariş Özeti</h3>
              <OrderSummary />

              {step === 1 ? (
                <button onClick={() => selectedAddressId && setStep(2)} disabled={!selectedAddressId}
                  className="w-full bg-[#23A6F0] text-white py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] disabled:opacity-50 disabled:cursor-not-allowed mt-4">
                  Kaydet ve Devam Et
                </button>
              ) : (
                <button onClick={handleCompleteOrder} disabled={!selectedCardId || !ccv || orderSubmitting}
                  className="w-full bg-[#23A6F0] text-white py-3 rounded-[5px] font-bold text-sm hover:bg-[#1a8cd1] disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex items-center justify-center gap-2">
                  {orderSubmitting && <Loader2 size={16} className="animate-spin" />}
                  Ödeme Yap
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const OrderSummary = () => {
  const cart = useSelector((state) => state.shoppingCart.cart);
  const checkedItems = cart.filter((item) => item.checked);
  const totalPrice = checkedItems.reduce((sum, item) => sum + item.product.price * item.count, 0);
  const shippingCost = 29.99;
  const shippingDiscount = totalPrice >= 150 ? shippingCost : 0;
  const grandTotal = totalPrice + shippingCost - shippingDiscount;

  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex justify-between text-[#737373]"><span>Ürünlerin Toplamı</span><span className="text-[#252B42] font-bold">${totalPrice.toFixed(2)}</span></div>
      <div className="flex justify-between text-[#737373]"><span>Kargo Toplam</span><span className="text-[#252B42] font-bold">${shippingCost.toFixed(2)}</span></div>
      {shippingDiscount > 0 && <div className="flex justify-between text-[#737373]"><span>$150 Üzeri Kargo Bedava</span><span className="text-[#23856D] font-bold">-${shippingDiscount.toFixed(2)}</span></div>}
      <hr className="border-[#EBEBEB] my-2" />
      <div className="flex justify-between"><span className="text-[#252B42] font-bold">Toplam</span><span className="text-[#23A6F0] font-bold text-lg">${grandTotal.toFixed(2)}</span></div>
    </div>
  );
};

export default CreateOrderPage;