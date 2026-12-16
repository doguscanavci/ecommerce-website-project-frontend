import { useEffect, useEffectEvent, useState } from 'react';
import { Link, Redirect } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import type { FieldError, SubmitHandler } from 'react-hook-form';
import { toast } from 'react-toastify';
import { isAxiosError } from 'axios';
import { Plus, Trash2, X, Loader2, User, Phone, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setAddress, setPayment, setCart } from '../store/actions/shoppingCartActions';
import type { Address, ApiErrorBody, Card } from '../types/api';
import { getAddresses, createAddress, updateAddress, deleteAddress } from '../api/addressService';
import { getCards, createCard, updateCard, deleteCard } from '../api/cardService';
import { createOrder } from '../api/orderService';
import { formatMaskedCard, getCardLast4 } from '../utils/card';
import { logError } from '../utils/logError';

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

// ======================== FORM TYPES ======================== //

// Adres formunun alanları. `as const`: dizinin elemanları genel string değil, tam bu metinler.
// Sıra, backend'in AddressResponse'undaki sırayla aynı (id hariç).
const ADDRESS_FIELDS = ['title', 'name', 'surname', 'phone', 'city', 'district', 'neighborhood', 'address'] as const;

// Form tipi doğrudan diziden türüyor: dizi ile tip birebir aynı olmak ZORUNDA (tek kaynak).
// (typeof ADDRESS_FIELDS)[number] = 'title' | 'name' | ... | 'address'
// Record<K, V> = K'deki her anahtarın değeri V tipinde olan nesne
type AddressFormValues = Record<(typeof ADDRESS_FIELDS)[number], string>;

interface CardFormValues {
  card_no: string;
  name_on_card: string;
  // <select> metin verir ("3"); "Düzenle" ise backend'den gelen sayıyı (3) yazar. İkisi de gerçekten oluyor.
  expire_month: string | number;
  expire_year: string | number;
}

// Redux'a giden kart: yalnızca gösterim için gereken alanlar kopyalanır (store'a ve redux-logger'a fazlası düşmesin)
const toPaymentCard = (card: Card): Partial<Card> => ({
  id: card.id,
  card_last4: getCardLast4(card),
  expire_month: card.expire_month,
  expire_year: card.expire_year,
  name_on_card: card.name_on_card,
});

const CreateOrderPage = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.client.user);
  const authChecked = useAppSelector((state) => state.client.authChecked);
  const cart = useAppSelector((state) => state.shoppingCart.cart);
  const selectedAddress = useAppSelector((state) => state.shoppingCart.address);
  const selectedPaymentData = useAppSelector((state) => state.shoppingCart.payment);
  const isLoggedIn = user && user.email;

  const [step, setStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderSubmitting, setOrderSubmitting] = useState(false);

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [secure3D, setSecure3D] = useState(true);

  const checkedItems = cart.filter((item) => item.checked);
  const totalPrice = checkedItems.reduce((sum, item) => sum + item.product.price * item.count, 0);
  const shippingCost = 29.99;
  const shippingDiscount = totalPrice >= 150 ? shippingCost : 0;
  const grandTotal = totalPrice + shippingCost - shippingDiscount;

  // Address state
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [addressLoading, setAddressLoading] = useState(true);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [addressSubmitting, setAddressSubmitting] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(selectedAddress?.id || null);

  // Card state
  const [cards, setCards] = useState<Card[]>([]);
  const [cardLoading, setCardLoading] = useState(true);
  const [showCardForm, setShowCardForm] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [cardSubmitting, setCardSubmitting] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(selectedPaymentData?.id || null);
  // CVV yalnızca bu bileşenin yerel state'inde: Redux/localStorage'a yazılmaz
  const [ccv, setCcv] = useState('');

  const addressForm = useForm<AddressFormValues>();
  const cardForm = useForm<CardFormValues>();

  // Not: setAddressLoading(true) / setCardLoading(true) burada değil, bu fonksiyonları yeniden çağıran
  // handler'larda. İlk yüklemede değer zaten true. setState'ler yalnızca .then/.catch/.finally içinde:
  // effect'ten çağrıldıklarında "effect içinde senkron setState" (react-hooks/set-state-in-effect) olmasın.
  const fetchAddresses = () => {
    getAddresses()
      .then((data) => {
        setAddresses(data);
        if (!selectedAddressId && data.length > 0) {
          setSelectedAddressId(data[0].id);
          dispatch(setAddress(data[0]));
        }
      })
      .catch((err) => { logError('Failed to fetch addresses', err); })
      .finally(() => { setAddressLoading(false); });
  };

  const fetchCards = () => {
    getCards()
      .then((data) => {
        setCards(data);
        if (!selectedCardId && data.length > 0) { setSelectedCardId(data[0].id); dispatch(setPayment(toPaymentCard(data[0]))); }
      })
      .catch((err) => { logError('Failed to fetch cards', err); })
      .finally(() => { setCardLoading(false); });
  };

  // useEffectEvent: effect yalnızca isLoggedIn değişince çalışsın, ama o anki (en güncel) fonksiyonları çağırsın.
  // (useCallback'e alıp bağımlılık yapmak, seçim her değiştiğinde adres/kartları yeniden çekerdi.)
  const loadInitialData = useEffectEvent(() => {
    fetchAddresses();
    fetchCards();
  });

  useEffect(() => {
    if (isLoggedIn) {
      loadInitialData();
    }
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

  {/* ======================== ADDRESS ======================== */}
  const handleSelectAddress = (addr: Address) => { setSelectedAddressId(addr.id); dispatch(setAddress(addr)); };

  const handleEditAddress = (addr: Address) => {
    setEditingAddress(addr);
    // Eskiden: Object.entries(addr) ile id ve user_id dışındaki her alan. Backend'in döndürdüğü alanlar
    // (id hariç) ADDRESS_FIELDS ile birebir aynı, yani aynı alanlar aynı sırayla dolduruluyor.
    // k artık genel string değil, gerçek bir form alanı adı: hem setValue hem addr[k] tip kontrolünden geçiyor.
    ADDRESS_FIELDS.forEach((k) => { addressForm.setValue(k, addr[k] || ''); });
    setShowAddressForm(true);
  };

  const handleDeleteAddress = async (id: number) => {
    if (!window.confirm('Bu adresi silmek istediğinize emin misiniz?')) return;
    try {
      await deleteAddress(id); toast.success('Adres silindi');
      // Seçili adres silindiyse kalan ilkini seç (yoksa temizle). fetchAddresses'taki `!selectedAddressId`
      // kontrolü bu render'ın eski değerini (silinen id) gördüğü için otomatik seçime güvenilmiyor.
      if (selectedAddressId === id) {
        const next = addresses.find((a) => a.id !== id);
        if (next) { setSelectedAddressId(next.id); dispatch(setAddress(next)); }
        else { setSelectedAddressId(null); dispatch(setAddress({})); }
      }
      setAddressLoading(true); fetchAddresses();
    }
    catch { toast.error('Adres silinemedi'); }
  };

  const handleAddNewAddress = () => {
    setEditingAddress(null);
    addressForm.reset({ title: '', name: '', surname: '', phone: '', city: '', district: '', neighborhood: '', address: '' });
    setShowAddressForm(true);
  };

  const onAddressSubmit: SubmitHandler<AddressFormValues> = async (data) => {
    setAddressSubmitting(true);
    try {
      if (editingAddress) { await updateAddress({ id: editingAddress.id, ...data }); toast.success('Adres güncellendi'); }
      else { await createAddress(data); toast.success('Adres eklendi'); }
      setShowAddressForm(false); setEditingAddress(null); addressForm.reset(); setAddressLoading(true); fetchAddresses();
    } catch (err) { toast.error((isAxiosError<ApiErrorBody>(err) && err.response?.data?.message) || 'İşlem başarısız'); }
    finally { setAddressSubmitting(false); }
  };

  {/* ======================== CARD ======================== */}
  const handleSelectCard = (card: Card) => {
    // Kartın içindeki inputlara tıklamak da buraya gelir: yalnızca seçim gerçekten değişince temizle
    if (card.id !== selectedCardId) setCcv('');
    setSelectedCardId(card.id);
    dispatch(setPayment(toPaymentCard(card)));
  };

  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    // Tam numara backend'den gelmiyor: alan boş açılır; boş bırakılırsa mevcut numara korunur
    cardForm.setValue('card_no', '');
    cardForm.setValue('expire_month', card.expire_month);
    cardForm.setValue('expire_year', card.expire_year);
    cardForm.setValue('name_on_card', card.name_on_card);
    setShowCardForm(true);
  };

  const handleDeleteCard = async (id: number) => {
    if (!window.confirm('Bu kartı silmek istediğinize emin misiniz?')) return;
    try {
      await deleteCard(id); toast.success('Kart silindi');
      // Seçili kart silindiyse kalan ilkini seç (yoksa temizle); neden: handleDeleteAddress'e bakın
      if (selectedCardId === id) {
        const next = cards.find((c) => c.id !== id);
        setCcv('');
        if (next) { setSelectedCardId(next.id); dispatch(setPayment(toPaymentCard(next))); }
        else { setSelectedCardId(null); dispatch(setPayment({})); }
      }
      setCardLoading(true); fetchCards();
    }
    catch { toast.error('Kart silinemedi'); }
  };

  // X / İptal: formu kapat ve yazılanları (kart numarası dahil) temizle
  const closeCardForm = () => {
    setShowCardForm(false);
    setEditingCard(null);
    cardForm.reset({ card_no: '', expire_month: '', expire_year: '', name_on_card: '' });
  };

  const handleAddNewCard = () => {
    setEditingCard(null);
    cardForm.reset({ card_no: '', expire_month: '', expire_year: '', name_on_card: '' });
    setShowCardForm(true);
  };

  const onCardSubmit: SubmitHandler<CardFormValues> = async (data) => {
    setCardSubmitting(true);
    const { card_no: newCardNo, ...rest } = data;
    const payload = { ...rest, expire_month: Number(rest.expire_month), expire_year: Number(rest.expire_year) };
    try {
      // Düzenlemede numara opsiyonel: boşsa card_no hiç gönderilmez (backend eski son 4 haneyi korur)
      if (editingCard) { await updateCard({ id: editingCard.id, ...payload, ...(newCardNo ? { card_no: newCardNo } : {}) }); toast.success('Kart güncellendi'); }
      else { await createCard({ ...payload, card_no: newCardNo }); toast.success('Kart eklendi'); }
      setShowCardForm(false); setEditingCard(null); cardForm.reset(); setCardLoading(true); fetchCards();
    } catch (err) { toast.error((isAxiosError<ApiErrorBody>(err) && err.response?.data?.message) || 'İşlem başarısız'); }
    finally { setCardSubmitting(false); }
  };

  {/* ======================== COMPLETE ORDER ======================== */}
  const handleCompleteOrder = async () => {
    const selectedCard = cards.find(c => c.id === selectedCardId);
    if (!selectedAddressId || !selectedCard) {
      toast.error('Adres ve kart seçimi yapınız');
      return;
    }
    if (!/^\d{3,4}$/.test(ccv)) {
      toast.error('CVV giriniz (3-4 haneli)');
      return;
    }
    if (!termsAccepted) {
      toast.error('Lütfen sözleşmeleri onaylayınız.');
      return;
    }
    if (checkedItems.length === 0) {
      toast.error('Sepetinizde seçili ürün yok');
      return;
    }

    const orderPayload = {
      address_id: selectedAddressId,
      // order_date gönderilmiyor: CreateOrderRequest'te yok; backend tarihi @PrePersist ile kendisi atıyor
      // Kayıtlı kart id ile gider; numara/isim/son kullanma tarihini backend kendi kaydından alır
      card_id: selectedCard.id,
      card_ccv: ccv, // string: baştaki sıfır korunur
      price: Number(grandTotal.toFixed(2)),
      products: checkedItems.map(item => ({
        product_id: item.product.id,
        count: item.count,
        detail: item.product.name,
      })),
    };

    setOrderSubmitting(true);
    try {
      await createOrder(orderPayload);
      // Yalnızca sipariş edilen (işaretli) ürünleri çıkar; işaretlenmemişler sepette kalsın
      dispatch(setCart(cart.filter((item) => !item.checked)));
      dispatch(setAddress({}));
      dispatch(setPayment({}));
      setCcv('');
      setOrderComplete(true);
    } catch (err) {
      // Backend'in mesajı (ör. "Kartın son kullanma tarihi geçmiş") varsa aynen gösterilir
      toast.error((isAxiosError<ApiErrorBody>(err) && err.response?.data?.message) || 'Sipariş oluşturulamadı');
    } finally {
      setOrderSubmitting(false);
    }
  };

  // FieldError: react-hook-form'un alan hatası tipi. Bir yerde inputClass(false) diye de çağrılıyor.
  const inputClass = (hasError?: FieldError | boolean) =>
    `w-full px-4 py-2 border rounded-[5px] text-sm text-[#252B42] outline-none transition-all focus:border-[#23A6F0] focus:ring-1 focus:ring-[#23A6F0] ${
      hasError ? 'border-red-400 bg-red-50' : 'border-[#E6E6E6] bg-white'
    }`;

  const currentYear = new Date().getFullYear();
  const activeAddress = addresses.find(a => a.id === selectedAddressId);

  {/* ======================== ORDER COMPLETE ======================== */}
  if (orderComplete) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-32 font-['Montserrat'] gap-6">
        <CheckCircle size={80} className="text-[#23856D]" />
        <h2 className="text-[#252B42] text-3xl font-bold">Tebrikler!</h2>
        <p className="text-[#737373] text-base text-center max-w-md">
          Siparişiniz başarıyla oluşturuldu. Siparişiniz en kısa sürede hazırlanıp kargoya verilecektir.
        </p>
        <div className="flex gap-4 mt-4">
          <Link to="/shop" className="bg-[#23A6F0] text-white px-8 py-3 rounded-[5px] font-bold text-sm hover:bg-[#1A85D6] transition-all">
            Alışverişe Devam Et
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] flex flex-col font-['Montserrat'] pb-20">
      <div className="container mx-auto px-4 md:px-32 py-8">
        
        {/* ======================== TABS HEADER ======================== */}
        <div className="flex bg-white rounded-lg border border-[#EBEBEB] mb-6 overflow-hidden">
          {/* Tab 1: Adres */}
          <div 
            onClick={() => setStep(1)}
            className={`flex-1 p-4 flex justify-between items-center cursor-pointer transition-all ${step === 1 ? 'border-b-4 border-[#23A6F0]' : 'border-b-4 border-transparent hover:bg-gray-50'}`}
          >
            <div>
              <h2 className={`text-lg font-bold ${step === 1 ? 'text-[#23A6F0]' : 'text-[#333333]'}`}>Adres Bilgileri</h2>
              <p className="text-sm text-[#737373] mt-1 line-clamp-1">
                {activeAddress ? `${activeAddress.title} - ${activeAddress.neighborhood}, ${activeAddress.district}/${activeAddress.city}` : 'Lütfen adres seçiniz'}
              </p>
            </div>
            {step === 2 && (
              <span className="text-sm font-semibold text-[#737373] underline cursor-pointer hover:text-[#23A6F0]">Değiştir</span>
            )}
          </div>
          
          {/* Tab 2: Ödeme */}
          <div 
            onClick={() => selectedAddressId && setStep(2)}
            className={`flex-1 p-4 border-l border-[#EBEBEB] transition-all ${step === 2 ? 'border-b-4 border-[#23A6F0]' : 'border-b-4 border-transparent'} ${!selectedAddressId ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-50'}`}
          >
            <h2 className={`text-lg font-bold ${step === 2 ? 'text-[#23A6F0]' : 'text-[#333333]'}`}>Ödeme Seçenekleri</h2>
            <p className="text-sm text-[#737373] mt-1">Banka/Kredi Kartı veya Alışveriş Kredisi ile ödemenizi güvenle yapabilirsiniz.</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">

            {/* ======================== STEP 1: ADDRESS ======================== */}
            {step === 1 && (
              <div className="bg-white rounded-lg border border-[#EBEBEB] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[#252B42] text-xl font-bold">Teslimat Adresi</h2>
                  <button onClick={handleAddNewAddress} className="flex items-center gap-2 bg-[#23A6F0] text-white px-4 py-2 rounded-[5px] text-sm font-bold hover:bg-[#1A85D6]">
                    <Plus size={16} /> Yeni Adres Ekle
                  </button>
                </div>

                {showAddressForm && (
                  <div className="border border-[#EBEBEB] bg-[#FAFAFA] rounded-lg p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-[#252B42] font-bold text-base">{editingAddress ? 'Adresi Düzenle' : 'Yeni Adres Ekle'}</h3>
                      <button onClick={() => { setShowAddressForm(false); setEditingAddress(null); }} aria-label="Close address form" className="text-[#737373] hover:text-[#252B42]"><X size={20} /></button>
                    </div>
                    {/* ... Address Form ... */}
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
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${selectedAddressId === addr.id ? 'border-[#23A6F0] bg-[#F4FAFF] shadow-sm' : 'border-[#EBEBEB] hover:border-[#23A6F0]'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <input type="radio" checked={selectedAddressId === addr.id} readOnly className="w-4 h-4 accent-[#23A6F0]" />
                            <span className="text-[#252B42] font-bold text-sm">{addr.title}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={(e) => { e.stopPropagation(); handleEditAddress(addr); }} className="text-[#737373] hover:text-[#23A6F0] text-xs font-bold underline">Düzenle</button>
                            <button onClick={(e) => { e.stopPropagation(); handleDeleteAddress(addr.id); }} aria-label="Delete address" className="text-[#737373] hover:text-red-500"><Trash2 size={14} /></button>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-[#252B42] font-medium mb-1"><User size={14} className="text-[#23A6F0]" /><span>{addr.name} {addr.surname}</span></div>
                        <div className="flex items-center gap-2 text-sm text-[#737373] mb-2"><Phone size={14} /><span>{addr.phone}</span></div>
                        <p className="text-[#737373] text-xs">{addr.neighborhood}, {addr.district} / {addr.city}{addr.address && ` - ${addr.address}`}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ======================== STEP 2: CREDIT CARD ======================== */}
            {step === 2 && (
              <div className="bg-white rounded-lg border border-[#EBEBEB] p-6 shadow-sm">
                
                {/* Header: Kart ile Öde */}
                <div className="flex items-center gap-3 border-b border-[#EBEBEB] pb-4 mb-6">
                  <input type="radio" checked readOnly className="w-5 h-5 accent-[#23A6F0]" />
                  <div>
                    <h3 className="font-bold text-base text-[#333333]">Kart ile Öde</h3>
                    <p className="text-xs text-[#737373]">Kart ile ödemeyi seçtiniz. Banka veya Kredi Kartı kullanarak ödemenizi güvenle yapabilirsiniz.</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                  {/* Left Column: Card Info */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-[#333333]">Kart Bilgileri</h4>
                      <button onClick={handleAddNewCard} className="text-xs text-[#737373] hover:text-[#23A6F0] underline font-semibold">
                        Başka bir Kart ile Ödeme Yap
                      </button>
                    </div>

                    {showCardForm && (
                      <div className="bg-[#FAFAFA] border border-[#EBEBEB] rounded-lg p-4 mb-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-[#252B42] font-bold text-sm">{editingCard ? 'Kartı Düzenle' : 'Yeni Kart Ekle'}</h3>
                          <button onClick={closeCardForm} aria-label="Close card form" className="text-[#737373]"><X size={18} /></button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="col-span-2"><label className="text-[#252B42] font-bold text-xs mb-1 block">Kart Numarası</label><input type="text" maxLength={16} autoComplete="off" placeholder={editingCard ? `•••• ${getCardLast4(editingCard)} – değiştirmek için yeni numara gir` : '1234123412341234'} className={inputClass(cardForm.formState.errors.card_no)} {...cardForm.register('card_no', { required: editingCard ? false : 'Gerekli', pattern: { value: /^\d{16}$/, message: '16 hane' } })} /></div>
                          <div className="col-span-2"><label className="text-[#252B42] font-bold text-xs mb-1 block">Kart Üzerindeki İsim</label><input type="text" className={inputClass(cardForm.formState.errors.name_on_card)} {...cardForm.register('name_on_card', { required: 'Gerekli' })} /></div>
                          <div><label className="text-[#252B42] font-bold text-xs mb-1 block">Ay</label><select className={inputClass(cardForm.formState.errors.expire_month)} {...cardForm.register('expire_month', { required: 'Gerekli' })}><option value="">Ay</option>{Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, '0')}</option>)}</select></div>
                          <div><label className="text-[#252B42] font-bold text-xs mb-1 block">Yıl</label><select className={inputClass(cardForm.formState.errors.expire_year)} {...cardForm.register('expire_year', { required: 'Gerekli' })}><option value="">Yıl</option>{Array.from({ length: 15 }, (_, i) => <option key={currentYear + i} value={currentYear + i}>{currentYear + i}</option>)}</select></div>
                        </div>
                        <div className="flex justify-end gap-2 mt-3">
                          <button onClick={closeCardForm} className="px-4 py-1.5 border border-[#EBEBEB] text-[#737373] rounded text-xs font-bold">İptal</button>
                          <button onClick={cardForm.handleSubmit(onCardSubmit)} disabled={cardSubmitting} className="px-4 py-1.5 bg-[#23A6F0] text-white rounded text-xs font-bold disabled:opacity-60 flex items-center gap-2">
                            {cardSubmitting && <Loader2 size={12} className="animate-spin" />}{editingCard ? 'Güncelle' : 'Kaydet'}
                          </button>
                        </div>
                      </div>
                    )}

                    {cardLoading ? (
                      <div className="flex justify-center py-6"><div className="animate-spin rounded-full h-8 w-8 border-4 border-[#23A6F0] border-t-transparent"></div></div>
                    ) : cards.length === 0 ? (
                      <div className="text-center py-6 text-[#737373] bg-[#FAFAFA] border border-[#EBEBEB] rounded-lg mb-4"><CreditCard size={32} className="mx-auto mb-2 text-[#BDBDBD]" /><p className="font-bold text-sm">Kayıtlı kartınız yok</p></div>
                    ) : (
                      <div className="flex flex-col gap-3 mb-4">
                        {cards.map((card) => (
                          <div key={card.id} className="flex items-start gap-3">
                            <input type="radio" checked={selectedCardId === card.id} onChange={() => handleSelectCard(card)} className="mt-3 w-4 h-4 accent-[#23A6F0] cursor-pointer" />
                            <div 
                              onClick={() => handleSelectCard(card)}
                              className={`flex-1 border rounded-lg p-4 cursor-pointer transition-all ${selectedCardId === card.id ? 'border-[#23A6F0] shadow-sm' : 'border-[#EBEBEB] hover:border-[#23A6F0]'}`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-sm text-[#333333] flex items-center gap-2">
                                  <CreditCard size={16} className={selectedCardId === card.id ? 'text-[#23A6F0]' : 'text-gray-400'}/>
                                  {card.name_on_card}
                                </span>
                                <div className="flex gap-2">
                                  <button onClick={(e) => { e.stopPropagation(); handleEditCard(card); }} className="text-[#737373] hover:text-[#23A6F0] text-[11px] underline">Düzenle</button>
                                  <button onClick={(e) => { e.stopPropagation(); handleDeleteCard(card.id); }} aria-label="Delete card" className="text-[#737373] hover:text-red-500"><Trash2 size={12} /></button>
                                </div>
                              </div>
                              <p className="text-[#333333] font-semibold tracking-widest text-sm">{formatMaskedCard(card)}</p>
                              <p className="text-[#737373] text-xs text-right mt-1">{String(card.expire_month).padStart(2, '0')}/{card.expire_year}</p>
                              
                              {/* CVV Input inside selected card */}
                              {selectedCardId === card.id && (
                                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
                                  <label className="text-[#333333] font-bold text-xs">CVV</label>
                                  <input
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="off"
                                    maxLength={4}
                                    placeholder="***"
                                    value={ccv}
                                    onChange={(e) => setCcv(e.target.value.replace(/\D/g, ''))}
                                    className="border border-[#EBEBEB] px-3 py-1.5 w-16 rounded text-center text-sm outline-none focus:border-[#23A6F0]"
                                  />
                                  <span className="text-[10px] text-gray-400">Kartın arkasındaki 3-4 hane</span>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Installments */}
                  <div className="flex-1">
                    <h4 className="font-bold text-[#333333] mb-1">Taksit Seçenekleri</h4>
                    <p className="text-xs text-[#737373] mb-4">Kartınıza uygun taksit seçeneğini seçiniz</p>
                    
                    <div className="border border-[#EBEBEB] rounded-lg overflow-hidden">
                      <div className="grid grid-cols-2 bg-[#FAFAFA] p-3 text-xs font-bold text-[#333333] border-b border-[#EBEBEB]">
                        <span>Taksit Sayısı</span>
                        <span className="text-right">Aylık Ödeme</span>
                      </div>
                      <div className="grid grid-cols-2 p-3 text-sm items-center bg-white">
                        <div className="flex items-center gap-2">
                          <input type="radio" checked readOnly className="accent-[#23A6F0] w-4 h-4" />
                          <span className="font-semibold text-[#333333]">Tek Çekim</span>
                        </div>
                        <span className="text-right font-bold text-[#333333]">${grandTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3D Secure Checkbox */}
                <div className="mt-8 pt-4 border-t border-[#EBEBEB]">
                  <label className="flex items-center gap-2 cursor-pointer w-max">
                    <input 
                      type="checkbox" 
                      checked={secure3D}
                      onChange={(e) => setSecure3D(e.target.checked)}
                      className="w-4 h-4 accent-[#23A6F0] rounded"
                    />
                    <span className="text-sm font-bold text-[#333333]">3D Secure ile ödemek istiyorum.</span>
                  </label>
                </div>

              </div>
            )}
          </div>

          {/* ======================== RIGHT SIDEBAR: ORDER SUMMARY & ACTION ======================== */}
          <div className="w-full lg:w-[340px] flex-shrink-0">
            <div className="sticky top-6 flex flex-col gap-4">
              
              {/* Checkout Button (Top - for Payment step) */}
              {step === 2 && (
                <button 
                  onClick={handleCompleteOrder} 
                  disabled={!selectedCardId || !ccv || !termsAccepted || orderSubmitting}
                  className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all text-white
                    ${(!selectedCardId || !ccv || !termsAccepted || orderSubmitting) 
                      ? 'bg-[#BDBDBD] cursor-not-allowed' 
                      : 'bg-[#23A6F0] hover:bg-[#1A85D6]'}`
                  }
                >
                  {orderSubmitting && <Loader2 size={20} className="animate-spin" />}
                  Ödeme Yap
                </button>
              )}

              {/* Terms Checkbox (Only visible in Payment step) */}
              {step === 2 && (
                <div className="bg-white rounded-lg border border-[#EBEBEB] p-4 flex items-start gap-3 shadow-sm">
                  <input 
                    type="checkbox" 
                    id="terms" 
                    checked={termsAccepted} 
                    onChange={(e) => setTermsAccepted(e.target.checked)} 
                    className="mt-1 w-4 h-4 accent-[#23A6F0] rounded cursor-pointer" 
                  />
                  <label htmlFor="terms" className="text-xs text-[#737373] cursor-pointer leading-5">
                    <span className="font-bold underline hover:text-[#23A6F0]">Ön Bilgilendirme Koşulları</span>'nı ve <span className="font-bold underline hover:text-[#23A6F0]">Mesafeli Satış Sözleşmesi</span>'ni okudum, onaylıyorum.
                  </label>
                </div>
              )}

              {/* Order Summary Box */}
              <div className="bg-white rounded-lg border border-[#EBEBEB] p-6 shadow-sm">
                <h3 className="text-[#333333] font-bold text-lg mb-6">Sipariş Özeti</h3>
                
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between text-[#737373]">
                    <span>Ürünün Toplamı</span>
                    <span className="text-[#333333] font-bold">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#737373]">
                    <span>Kargo Toplam</span>
                    <span className="text-[#333333] font-bold">${shippingCost.toFixed(2)}</span>
                  </div>
                  {shippingDiscount > 0 && (
                    <div className="flex justify-between text-[#737373]">
                      <span className="w-2/3">$150 ve Üzeri Kargo Bedava (Satıcı Karşılar)</span>
                      <span className="text-[#23A6F0] font-bold">-${shippingDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <hr className="border-[#EBEBEB] my-2" />
                  <div className="flex justify-between">
                    <span className="text-[#333333] font-bold text-base">Toplam</span>
                    <span className="text-[#23A6F0] font-bold text-lg">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Continue/Checkout Button (Bottom) */}
                {step === 1 ? (
                  <button onClick={() => selectedAddressId && setStep(2)} disabled={!selectedAddressId}
                    className="w-full bg-[#23A6F0] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#1A85D6] disabled:bg-[#BDBDBD] disabled:cursor-not-allowed mt-6 transition-colors">
                    Kaydet ve Devam Et
                  </button>
                ) : (
                  <button 
                    onClick={handleCompleteOrder} 
                    disabled={!selectedCardId || !ccv || !termsAccepted || orderSubmitting}
                    className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 mt-6 transition-colors text-white
                      ${(!selectedCardId || !ccv || !termsAccepted || orderSubmitting) 
                        ? 'bg-[#BDBDBD] cursor-not-allowed' 
                        : 'bg-[#23A6F0] hover:bg-[#1A85D6]'}`
                    }
                  >
                    {orderSubmitting && <Loader2 size={20} className="animate-spin" />}
                    Ödeme Yap
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreateOrderPage;