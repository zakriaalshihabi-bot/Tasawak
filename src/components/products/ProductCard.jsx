
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, exchangeRate } = useCart();
  const priceInSYP = (product.price * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 });
  const originalPriceInSYP = product.originalPrice ? (product.originalPrice * exchangeRate).toLocaleString('ar-SY', { style: 'currency', currency: 'SYP', minimumFractionDigits: 0 }) : null;

  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md h-full flex flex-col"
    >
      <Link to={`/products/${product.id}`} className="block">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      </Link>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex-grow">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
          ))}
          <span className="text-xs text-gray-500 dark:text-gray-400 mr-2">{product.rating} ({product.reviews})</span>
        </div>
        <div className="flex items-baseline mb-4" dir="ltr">
          <span className="text-xl font-bold text-gray-900 dark:text-white">{priceInSYP}</span>
          {originalPriceInSYP && <span className="text-sm text-gray-500 line-through mr-2">{originalPriceInSYP}</span>}
        </div>
        <Button onClick={() => addToCart(product)} disabled={!product.inStock} className="w-full mt-auto">
          <ShoppingCart className="w-4 h-4 ml-2" />
          {product.inStock ? 'أضف إلى السلة' : 'غير متوفر'}
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
