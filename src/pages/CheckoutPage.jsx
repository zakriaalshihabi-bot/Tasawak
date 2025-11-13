
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, CheckCircle, Wallet, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { sendOrderNotifications } from '@/utils/notifications';

const syrianCities = ["دمشق", "حلب", "حمص", "اللاذقية", "طرطوس", "حماة", "الرقة", "دير الزور", "إدلب", "درعا", "السويداء", "القنيطرة", "الحسكة"];

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart, exchangeRate } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [step, setStep] = useState('shipping');
  const [shippingInfo, setShippingInfo] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
  });

  useEffect(() => {
    if (cartItems.length === 0 && !isProcessing) {
      navigate('/cart');
    }
  }, [cartItems, navigate, isProcessing]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateShippingForm = () => {
    const { fullName, email, phone, address, city } = formData;
    if (!fullName || !email || !phone || !address || !city) {
      toast({ title: "خطأ", description: "يرجى ملء جميع الحقول الإلزامية.", variant: "destructive" });
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({ title: "خطأ", description: "يرجى إدخال بريد إلكتروني صالح.", variant: "destructive" });
      return false;
    }
    const syrianPhoneRegex = /^(?:\+9639|09)\d{8}$/;
    if (!syrianPhoneRegex.test(phone)) {
      toast({ title: "خطأ", description: "يرجى إدخال رقم هاتف سوري صالح (يبدأ بـ 09 أو +9639).", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (validateShippingForm()) {
      setShippingInfo(formData);
      setStep('payment');
    }
  };

  const handleConfirmOrder = async () => {
    if (!paymentMethod) {
      toast({ title: "خطأ", description: "يرجى اختيار طريقة دفع أولاً.", variant: "destructive" });
      return;
    }
    if (paymentMethod !== 'cod') {
       toast({ title: "غير متوفر", description: "طريقة الدفع هذه غير متاحة حالياً.", variant: "destructive" });
       return;
    }

    setIsProcessing(true);

    const subtotal = getCartTotal();
    const orderData = {
      items: cartItems,
      subtotal: subtotal,
      shippingCost: 0,
      tax: 0,
      total: subtotal,
      shippingAddress: {
        fullName: shippingInfo.fullName,
        address: shippingInfo.address,
        city: shippingInfo.city,
        country: 'Syria',
      },
      contactDetails: {
        email: shippingInfo.email,
        phone: shippingInfo.phone,
      },
      paymentMethod: paymentMethod,
    };

    const newOrder = addOrder(orderData);
    
    // Asynchronously send notifications without blocking navigation
    sendOrderNotifications(newOrder, exchangeRate).catch(console.error);

    clearCart();
    
    toast({
      title: "تم تقديم الطلب بنجاح!",
      description: "سيتم توجيهك لصفحة تأكيد الطلب.",
    });
    
    navigate(`/order-confirmation/${newOrder.id}`);
  };

  const renderShippingStep = () => (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <form onSubmit={handleShippingSubmit} className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Truck className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">الخطوة 1: معلومات الشحن</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">الاسم الكامل *</Label>
                <Input type="text" id="fullName" name="fullName" required value={formData.fullName} onChange={handleInputChange} />
              </div>
              <div>
                <Label htmlFor="email">البريد الإلكتروني *</Label>
                <Input type="email" id="email" name="email" required value={formData.email} onChange={handleInputChange} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="phone">رقم الهاتف السوري *</Label>
                <Input type="tel" id="phone" name="phone" placeholder="09xxxxxxxx" required value={formData.phone} onChange={handleInputChange} dir="ltr" className="text-left" />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">العنوان التفصيلي (الشارع، البناء، الطابق) *</Label>
                <Input type="text" id="address" name="address" required value={formData.address} onChange={handleInputChange} />
              </div>
              <div>
                <Label htmlFor="city">المدينة *</Label>
                <select id="city" name="city" required value={formData.city} onChange={handleInputChange} className="w-full mt-1 px-4 py-2 h-10 rounded-lg border border-input bg-background dark:border-gray-600 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-ring dark:focus:ring-blue-500">
                  <option value="">اختر مدينة</option>
                  {syrianCities.map(city => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>
            </div>
            <Button type="submit" size="lg" className="w-full mt-6">
              المتابعة إلى الدفع
            </Button>
          </motion.div>
        </form>
      </div>
      {renderOrderSummary()}
    </div>
  );

  const renderPaymentStep = () => (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-6">
            <CreditCard className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">الخطوة 2: طريقة الدفع</h2>
          </div>
          <div className="space-y-3">
            <div onClick={() => setPaymentMethod('cod')} className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-blue-500 border-2 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-300 dark:border-gray-600'}`}>
              <div className="flex items-center space-x-3">
                <Wallet className="w-6 h-6 text-blue-700 dark:text-blue-300 ml-2" />
                <span className="font-semibold text-blue-800 dark:text-blue-200">الدفع عند الاستلام</span>
              </div>
              {paymentMethod === 'cod' && <CheckCircle className="w-6 h-6 text-blue-500" />}
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-not-allowed bg-gray-100 dark:bg-gray-700 opacity-50">
              <div className="flex items-center space-x-3">
                <CreditCard className="w-6 h-6 ml-2" />
                <span>بطاقة الائتمان/الخصم</span>
              </div>
              <span className="text-xs">الخدمة غير متاحة حالياً</span>
            </div>
             <div className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-not-allowed bg-gray-100 dark:bg-gray-700 opacity-50">
              <div className="flex items-center space-x-3">
                <img src="https://www.paypalobjects.com/webstatic/mktg/logo-center/PP_Acceptance_Marks_for_LogoCenter_294x111.png" alt="PayPal" className="w-16 grayscale"/>
                <span>باي بال</span>
              </div>
              <span className="text-xs">الخدمة غير متاحة حالياً</span>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <Button variant="outline" onClick={() => setStep('shipping')} className="flex-1">
              العودة
            </Button>
            <Button onClick={handleConfirmOrder} size="lg" className="flex-grow" disabled={!paymentMethod || isProcessing}>
              {isProcessing ? <><RefreshCw className="ml-2 h-4 w-4 animate-spin" /> جاري التأكيد...</> : "تأكيد الطلب"}
            </Button>
          </div>
        </motion.div>
      </div>
      {renderOrderSummary(shippingInfo)}
    </div>
  );

  const renderOrderSummary = (shippingData = null) => {
    const subtotal = getCartTotal();
    const total = subtotal; 
    const totalSYP = (total * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 });

    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sticky top-24">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">ملخص الطلب</h2>
          <div className="space-y-3 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">{item.name} x {item.quantity}</span>
                <span className="text-gray-900 dark:text-white font-semibold">
                  {(item.price * item.quantity * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 })}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
            <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
              <span>الإجمالي</span>
              <span>{totalSYP}</span>
            </div>
          </div>
          {shippingData && (
            <div className="border-t border-gray-200 dark:border-gray-700 mt-4 pt-4">
              <h3 className="font-bold mb-2">الشحن إلى:</h3>
              <address className="text-sm not-italic text-gray-600 dark:text-gray-400">
                <p>{shippingData.fullName}</p>
                <p>{shippingData.address}</p>
                <p>{shippingData.city}, Syria</p>
                <p>{shippingData.email}</p>
                <p>{shippingData.phone}</p>
              </address>
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <Helmet>
        <title>الدفع - Tasawak</title>
        <meta name="description" content="أكمل عملية الشراء بأمان" />
      </Helmet>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">الدفع</h1>
        {step === 'shipping' && renderShippingStep()}
        {step === 'payment' && renderPaymentStep()}
      </div>
    </>
  );
};

export default CheckoutPage;
