
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import ProductCard from '@/components/products/ProductCard';
import { products, categories } from '@/data/products';

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    let filtered = [...products];

    if (categoryParam) {
      setSelectedCategories([categoryParam]);
      filtered = filtered.filter(p => p.category === categoryParam);
    }

    if (searchParam) {
      const query = searchParam.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    if (selectedCategories.length > 0 && !categoryParam) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    filtered = filtered.filter(p =>
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    filtered = filtered.filter(p => p.rating >= minRating);

    setFilteredProducts(filtered);
  }, [searchParams, selectedCategories, priceRange, minRating]);

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 2000]);
    setMinRating(0);
  };

  return (
    <>
      <Helmet>
        <title>المنتجات - Tasawak</title>
        <meta name="description" content="تصفح مجموعتنا الواسعة من المنتجات عالية الجودة في جميع الفئات." />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            جميع المنتجات
          </h1>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <SlidersHorizontal className="w-4 h-4 ml-2" />
            تصفية
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${showFilters ? 'block' : 'hidden'} md:block space-y-6 bg-white dark:bg-gray-800 p-6 rounded-lg h-fit sticky top-24`}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg text-gray-900 dark:text-white">تصفية</span>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                مسح الكل
              </Button>
            </div>

            <div>
              <span className="font-semibold text-gray-900 dark:text-white mb-3 block">الفئات</span>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={category.id}
                      checked={selectedCategories.includes(category.id)}
                      onCheckedChange={() => handleCategoryToggle(category.id)}
                    />
                    <Label
                      htmlFor={category.id}
                      className="text-sm cursor-pointer flex items-center space-x-2"
                    >
                      <span>{category.icon}</span>
                      <span>{category.name}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="font-semibold text-gray-900 dark:text-white mb-3 block">
                نطاق السعر: ${priceRange[0]} - ${priceRange[1]}
              </span>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={2000}
                step={10}
                className="mt-2"
              />
            </div>

            <div>
              <span className="font-semibold text-gray-900 dark:text-white mb-3 block">
                الحد الأدنى للتقييم: {minRating} ⭐
              </span>
              <Slider
                value={[minRating]}
                onValueChange={(value) => setMinRating(value[0])}
                max={5}
                step={0.5}
                className="mt-2"
              />
            </div>
          </motion.aside>

          <div className="md:col-span-3">
            <div className="mb-6 text-gray-600 dark:text-gray-400">
              عرض {filteredProducts.length} منتجات
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  لم يتم العثور على منتجات تطابق معاييرك
                </p>
                <Button onClick={clearFilters} className="mt-4">
                  مسح الفلاتر
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductsPage;
