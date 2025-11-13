
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Mail, MessageSquare } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const { getOrderById } = useAuth();
  const { exchangeRate } = useCart();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const foundOrder = getOrderById(orderId);
    setOrder(foundOrder);
  }, [orderId, getOrderById]);

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Package className="w-24 h-24 mx-auto text-gray-400 mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">لم يتم العثور على الطلب</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          لم نتمكن من العثور على الطلب الذي تبحث عنه.
        </p>
        <Link to="/products">
          <Button size="lg">متابعة التسوق</Button>
        </Link>
      </div>
    );
  }
  
  const totalSYP = (order.total * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 });
  
  return (
    <>
      <Helmet>
        <title>تم تأكيد الطلب - {order.id}</title>
        <meta name="description" content="تم تقديم طلبك بنجاح." />
      </Helmet>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">تم تأكيد طلبك بنجاح!</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">شكراً لك! طلبك قيد المعالجة الآن.</p>
          
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-6">
            <p className="text-gray-600 dark:text-gray-300">رقم طلبك هو:</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-wider">{order.id}</p>
          </div>

          <div className="flex justify-center gap-6 mb-8 text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-green-500" />
                  <span>تم إرسال تأكيد عبر البريد الإلكتروني</span>
              </div>
              <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500" />
                  <span>تم إرسال تأكيد عبر رسالة قصيرة</span>
              </div>
          </div>

          <div className="text-right space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">ملخص الطلب</h2>
              <div className="space-y-2">
                {order.items.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-gray-700 dark:text-gray-300">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="font-medium">
                      {(item.price * item.quantity * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 })}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 dark:border-gray-600 mt-3 pt-3 space-y-2">
                 <div className="flex justify-between font-bold text-lg text-gray-900 dark:text-white">
                   <span>الإجمالي</span>
                   <span>{totalSYP}</span>
                 </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">تفاصيل الشحن</h2>
              <div className="text-gray-700 dark:text-gray-300">
                <p className="font-medium">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.country}</p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">طريقة الدفع</h2>
               <p className="text-gray-700 dark:text-gray-300">الدفع عند الاستلام</p>
            </div>
          </div>
          
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/order-tracking">
                <Button>تتبع طلبك</Button>
              </Link>
              <Link to="/products">
                <Button variant="outline">متابعة التسوق</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderConfirmationPage;
