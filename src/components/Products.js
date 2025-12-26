"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Products = ({ products }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = useMemo(() => {
    const categoryMap = {};
    products.forEach((product) => {
      if (!categoryMap[product.category]) {
        categoryMap[product.category] = [];
      }
      categoryMap[product.category].push(product);
    });
    return Object.entries(categoryMap).map(([name, items]) => ({
      name,
      products: items,
      image: items[0]?.image, // Use first product's image
      count: items.length,
      priceRange: `$${Math.min(...items.map((p) => parseFloat(p.price))).toFixed(2)} - $${Math.max(...items.map((p) => parseFloat(p.price))).toFixed(2)}`,
    }));
  }, [products]);

  const openModal = (category) => {
    setActiveCategory(category);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setActiveCategory(null);
    setIsModalOpen(false);
  };

  return (
    <div className="py-20 px-4 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Choose Your Edition
          </h1>
          <p className="text-base text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Get our standalone premium products, or unlock the full experience with bundles and get additional products included free.
          </p>
        </motion.div>

        {/* Category Grid with Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => openModal(category)}
              className="group text-left focus:outline-none"
            >
              <div className="relative h-96 rounded-2xl overflow-hidden bg-zinc-900 border-2 border-zinc-700 group-hover:border-zinc-500 transition-all duration-300 shadow-lg">
                {category.image && (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-95"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h2 className="text-3xl font-bold text-white mb-4 uppercase tracking-widest">
                    {category.name.replace(/-/g, " ")}
                  </h2>
                  <p className="text-base text-zinc-300 mb-3">{category.count} Products</p>
                  <p className="text-xl font-bold text-cyan-400">{category.priceRange}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Modal Popup */}
        {isModalOpen && activeCategory && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900/95 rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto border border-zinc-700"
            >
              {/* Header */}
              <div className="sticky top-0 bg-zinc-900/95 flex justify-between items-center p-8 border-b border-zinc-700">
                <h2 className="text-3xl font-bold text-white uppercase tracking-wide">
                  {activeCategory.name.replace(/-/g, " ")}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-white text-3xl hover:text-zinc-400 font-light transition-colors"
                >
                  ×
                </button>
              </div>

              {/* Products List */}
              <div className="p-8 space-y-4">
                {activeCategory.products.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700 hover:border-zinc-600 hover:bg-zinc-800/70 transition-all duration-200 group"
                  >
                    <div className="flex justify-between items-start gap-6">
                      <div className="flex-1">
                        <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-blue-400 transition-colors">
                          {product.name}
                        </h3>
                        {product.description && (
                          <p className="text-sm text-zinc-400">
                            {product.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-4 ml-4 shrink-0">
                        <div className="text-right">
                          <div className="text-3xl font-bold text-white">${product.price}</div>
                          <div className="text-xs text-zinc-500">{product.currency}</div>
                        </div>
                        <Link
                          href={product.sellauthUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <button className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/50 flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
