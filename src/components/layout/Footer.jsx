
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-2xl font-bold text-white">Tasawak</span>
            <p className="mt-4 text-sm">
              وجهتك النهائية للتسوق للحصول على منتجات عالية الجودة بأسعار لا تقبل المنافسة.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-white font-semibold text-lg">المتجر</span>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-white transition-colors">كل المنتجات</Link></li>
              <li><Link to="/products?category=electronics" className="hover:text-white transition-colors">إلكترونيات</Link></li>
              <li><Link to="/products?category=clothing" className="hover:text-white transition-colors">ملابس</Link></li>
              <li><Link to="/products?category=sports" className="hover:text-white transition-colors">رياضة</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-white font-semibold text-lg">خدمة العملاء</span>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">تواصل معنا</Link></li>
              <li><Link to="/order-tracking" className="hover:text-white transition-colors">تتبع الطلب</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">الاسترجاع</a></li>
              <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
            </ul>
          </div>

          <div>
            <span className="text-white font-semibold text-lg">حسابي</span>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/profile" className="hover:text-white transition-colors">ملفي الشخصي</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">سجل الطلبات</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">سلة التسوق</Link></li>
              <li><Link to="/order-tracking" className="hover:text-white transition-colors">تتبع طلبي</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; 2025 Tasawak. كل الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
