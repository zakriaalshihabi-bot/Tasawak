
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Search, Package, MapPin, CheckCircle, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';

const OrderTrackingPage = () => {
  const [orderId, setOrderId] = useState('');
  const [contact, setContact] = useState('');
  const [foundOrder, setFoundOrder] = useState(null);
  const [error, setError] = useState('');
  const { findOrder } = useAuth();
  const { toast } = useToast();

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setError('');
    setFoundOrder(null);
    if (!orderId || !contact) {
      setError('يرجى ملء كلا الحقلين.');
      return;
    }
    const order = findOrder(orderId, contact);
    if (order) {
      setFoundOrder(order);
      toast({
        title: "تم العثور على الطلب!",
        description: `عرض تفاصيل الطلب ${order.id}.`,
      });
    } else {
      setError('لم يتم العثور على طلب بالتفاصيل المقدمة. يرجى التحقق والمحاولة مرة أخرى.');
    }
  };
  
  const isSyrianOrder = foundOrder?.shippingAddress.country === 'Syria';
  const currency = isSyrianOrder ? 'ل.س' : '$';

  return (
    <>
      <Helmet>
        <title>تتبع طلبك - Tasawak</title>
        <meta name="description" content="تحقق من حالة طلبك." />
      </Helmet>
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto text-center"
        >
          <Package className="w-16 h-16 mx-auto text-blue-600 mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            تتبع طلبك
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            أدخل رقم طلبك والبريد الإلكتروني أو الهاتف لرؤية حالته.
          </p>
        </motion.div>

        {!foundOrder ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
          >
            <form onSubmit={handleTrackOrder} className="space-y-6">
              <div>
                <Label htmlFor="orderId">رقم الطلب</Label>
                <input
                  type="text"
                  id="orderId"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="مثال، TASAWAK-123456789"
                  className="w-full mt-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <Label htmlFor="contact">البريد الإلكتروني أو رقم الهاتف</Label>
                <input
                  type="text"
                  id="contact"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="بريدك الإلكتروني أو هاتفك المستخدم عند الدفع"
                  className="w-full mt-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}
              <Button type="submit" size="lg" className="w-full">
                <Search className="w-5 h-5 ml-2" />
                تتبع الطلب
              </Button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              تفاصيل الطلب: {foundOrder.id}
            </h2>
            <div className="space-y-6">
              <div className="flex items-center">
                <CheckCircle className="w-6 h-6 text-green-500 ml-4" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">حالة الطلب</p>
                  <p className="text-gray-600 dark:text-gray-400">{foundOrder.status}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Truck className="w-6 h-6 text-blue-500 ml-4" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">طريقة الشحن</p>
                  <p className="text-gray-600 dark:text-gray-400">{foundOrder.shippingMethod}</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-red-500 ml-4 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">الشحن إلى</p>
                  <div className="text-gray-600 dark:text-gray-400">
                    <p>{foundOrder.shippingAddress.fullName}</p>
                    <p>{foundOrder.shippingAddress.address}</p>
                    <p>{foundOrder.shippingAddress.city}, {foundOrder.shippingAddress.country}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-4">المنتجات في طلبك</h3>
                <ul className="space-y-2">
                  {foundOrder.items.map(item => (
                     <li key={item.id} className="flex justify-between items-center bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                       <span>{item.name} x {item.quantity}</span>
                       <span className="font-medium">{(item.price * item.quantity).toFixed(2)}{currency}</span>
                     </li>
                  ))}
                </ul>
              </div>
              
              <div className="border-t border-gray-200 dark:border-gray-600 pt-4 text-left">
                <p className="text-lg font-bold text-gray-900 dark:text-white">الإجمالي: {foundOrder.total.toFixed(2)}{currency}</p>
              </div>

              <Button onClick={() => setFoundOrder(null)} variant="outline" className="w-full mt-6">
                تتبع طلب آخر
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default OrderTrackingPage;
