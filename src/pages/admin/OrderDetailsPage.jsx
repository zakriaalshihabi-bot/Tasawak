
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, Package, User, MapPin, CreditCard, Clock, Printer } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const OrderDetailsPage = () => {
    const { orderId } = useParams();
    const { getOrderById } = useAuth();
    const [order, setOrder] = useState(null);
    const { toast } = useToast();

    useEffect(() => {
        const foundOrder = getOrderById(orderId);
        setOrder(foundOrder);
    }, [orderId, getOrderById]);
    
    const handlePrint = () => {
      toast({
        title: '🚧 هذه الميزة قيد الإنشاء!',
        description: 'لا تقلق! يمكنك طلبها في رسالتك التالية! 🚀',
      });
    };

    if (!order) {
        return (
            <div className="text-center p-8">
                <h1 className="text-2xl font-bold">لم يتم العثور على الطلب</h1>
                <p className="mt-2 text-gray-600">لم نتمكن من العثور على تفاصيل لهذا الطلب.</p>
                 <Link to="/admin/orders">
                    <Button variant="link" className="mt-4">
                        <ArrowRight className="w-4 h-4 ml-2" />
                        العودة إلى الطلبات
                    </Button>
                </Link>
            </div>
        );
    }
    
    const isSyrianOrder = order.shippingAddress.country === 'Syria';
    const currency = isSyrianOrder ? 'ل.س' : '$';

    return (
        <>
            <Helmet>
                <title>تفاصيل الطلب {order.id} - المسؤول</title>
            </Helmet>
            <div>
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold">تفاصيل الطلب</h1>
                        <p className="text-gray-500 font-mono">{order.id}</p>
                    </div>
                     <Button onClick={handlePrint} variant="outline">
                        <Printer className="w-4 h-4 ml-2" />
                        طباعة / تصدير
                    </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                             <h2 className="text-xl font-bold mb-4 flex items-center"><Package className="ml-2"/>ملخص الطلب</h2>
                             <div className="space-y-3">
                                {order.items.map(item => (
                                    <div key={item.id} className="flex justify-between items-center border-b pb-3 dark:border-gray-700">
                                        <div className="flex items-center">
                                            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover ml-4"/>
                                            <div>
                                                <p className="font-semibold">{item.name}</p>
                                                <p className="text-sm text-gray-500">الكمية: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-semibold">{(item.price * item.quantity).toFixed(2)} {currency}</p>
                                            <p className="text-sm text-gray-500">({item.price.toFixed(2)} {currency} لكل قطعة)</p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                             <div className="mt-4 text-left">
                                <div className="flex justify-between py-1"><span>المجموع الفرعي:</span><span>{order.subtotal.toFixed(2)} {currency}</span></div>
                                <div className="flex justify-between py-1"><span>الشحن:</span><span>{order.shippingCost} {currency}</span></div>
                                <div className="flex justify-between py-1"><span>الضريبة:</span><span>{order.tax.toFixed(2)} {currency}</span></div>
                                <div className="flex justify-between py-2 font-bold text-lg border-t mt-2 dark:border-gray-700"><span>الإجمالي:</span><span>{order.total.toFixed(2)} {currency}</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-bold mb-4 flex items-center"><User className="ml-2"/>العميل</h2>
                            <p className="font-semibold">{order.shippingAddress.fullName}</p>
                            <p className="text-gray-600 dark:text-gray-400">{order.contactDetails.email}</p>
                            <p className="text-gray-600 dark:text-gray-400">{order.contactDetails.phone}</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-bold mb-4 flex items-center"><MapPin className="ml-2"/>عنوان الشحن</h2>
                            <address className="not-italic text-gray-600 dark:text-gray-400">
                                {order.shippingAddress.address}<br/>
                                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br/>
                                {order.shippingAddress.country}
                            </address>
                        </div>
                         <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-3">
                            <div className="flex items-center"><CreditCard className="ml-3 text-blue-500"/><p>طريقة الدفع: <span className="font-semibold">{order.paymentMethod}</span></p></div>
                            <div className="flex items-center"><Package className="ml-3 text-green-500"/><p>حالة الطلب: <span className="font-semibold">{order.status}</span></p></div>
                            <div className="flex items-center"><Clock className="ml-3 text-yellow-500"/><p>تاريخ الطلب: <span className="font-semibold text-sm">{new Date(order.createdAt).toLocaleString('ar-EG', { timeZone: 'Asia/Damascus' })}</span></p></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default OrderDetailsPage;
