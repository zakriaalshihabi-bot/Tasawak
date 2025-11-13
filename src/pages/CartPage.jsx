
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, exchangeRate } = useCart();
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const total = subtotal; 
  const totalSYP = (total * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 });

  if (cartItems.length === 0) {
    return (
      <>
        <Helmet>
          <title>سلة التسوق - Tasawak</title>
          <meta name="description" content="سلة التسوق الخاصة بك فارغة" />
        </Helmet>
        <div className="container mx-auto px-4 py-16 text-center">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-400 mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            سلة التسوق فارغة
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            يبدو أنك لم تقم بإضافة أي شيء إلى سلة التسوق الخاصة بك بعد
          </p>
          <Link to="/products">
            <Button size="lg">ابدأ التسوق</Button>
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>سلة التسوق - Tasawak</title>
        <meta name="description" content="راجع سلة التسوق الخاصة بك وتابع إلى الدفع" />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          سلة التسوق ({cartItems.length} منتجات)
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => {
              const itemPriceSYP = (item.price * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 });
              const itemTotalSYP = (item.price * item.quantity * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 });

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-lg p-4 flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <Link to={`/products/${item.id}`}>
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white hover:text-blue-600 transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      {itemPriceSYP} لكل قطعة
                    </p>
                    <div className="flex items-center space-x-4 mt-4">
                      <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-left flex-shrink-0">
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      {itemTotalSYP}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                ملخص الطلب
              </h2>
              <div className="space-y-3 mb-6">
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                    <span>الإجمالي</span>
                    <span>{totalSYP}</span>
                  </div>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full mt-4"
                onClick={() => navigate('/checkout')}
              >
                التقدم للدفع
              </Button>
              <Link to="/products">
                <Button variant="outline" size="lg" className="w-full mt-3">
                  متابعة التسوق
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default CartPage;
