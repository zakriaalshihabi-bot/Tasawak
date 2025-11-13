import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/products/ProductCard';
import { products } from '@/data/products';
const HomePage = () => {
  const featuredProducts = products.slice(0, 8);
  return <>
      <Helmet>
        <title>تسوق - وجهتك النهائية للتسوق</title>
        <meta name="description" content="اكتشف منتجات مذهلة بأسعار لا تقبل المنافسة. تسوق الإلكترونيات، الملابس، المنزل والحديقة، الرياضة، الكتب والمزيد." />
      </Helmet>

      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{
            opacity: 0,
            x: 50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6
          }}>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">تسوق ، عش أفضل</h1>
              <p className="text-xl mb-8 text-blue-100">اكتشف آلاف المنتجات بأسعار منافسة. جودة مضمونة، شحن سريع الى جميع المحافظات السورية ، وخدمة عملاء استثنائية.</p>
              <Link to="/products">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  تسوق الآن
                  <ArrowLeft className="mr-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: -50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} className="hidden md:block">
              <img alt="صورة تسوق رئيسية" className="rounded-lg shadow-2xl" src="https://images.unsplash.com/photo-1699293935954-47d86d319ef0" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="flex items-start space-x-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg ml-4">
                <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <span className="font-semibold text-lg text-gray-900 dark:text-white">شحن مجاني</span>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">للطلبات فوق 50 دولار</p>
              </div>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="flex items-start space-x-4">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg ml-4">
                <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <span className="font-semibold text-lg text-gray-900 dark:text-white">دفع آمن</span>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">معاملات آمنة 100%</p>
              </div>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }} className="flex items-start space-x-4">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg ml-4">
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <span className="font-semibold text-lg text-gray-900 dark:text-white">أفضل الأسعار</span>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">أقل الأسعار مضمونة</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              منتجات مميزة
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              تصفح تشكيلتنا المختارة من المنتجات الأكثر رواجًا
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => <motion.div key={product.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }}>
                <ProductCard product={product} />
              </motion.div>)}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg" variant="outline">
                عرض كل المنتجات
                <ArrowLeft className="mr-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{
          opacity: 0,
          scale: 0.9
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }}>
            <h2 className="text-4xl font-bold mb-4">انضم إلى نشرتنا الإخبارية</h2>
            <p className="text-xl mb-8 text-purple-100">
              احصل على صفقات حصرية وتحديثات تصل إلى بريدك الإلكتروني
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input type="email" placeholder="أدخل بريدك الإلكتروني" className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white" />
              <Button className="bg-white text-purple-600 hover:bg-gray-100">
                اشتراك
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>;
};
export default HomePage;