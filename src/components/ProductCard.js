"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ product, index = 0 }) => {
  const {
    id,
    name,
    image,
    price,
    currency = "USD",
    description,
    features = [],
    sellauthUrl,
    isBestValue = false,
    isUnavailable = false,
    paymentMethods = "Card, Apple Pay, Google Pay",
  } = product;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      {isBestValue && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-linear-to-r from-blue-500 to-purple-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full whitespace-nowrap">
          Best Value
        </div>
      )}
      <div className={`relative bg-zinc-900/50 backdrop-blur-sm rounded-xl border ${isBestValue ? 'border-blue-500/50' : 'border-zinc-800'} overflow-hidden transition-all duration-300 hover:border-zinc-700 h-full flex flex-col`}>
        {isUnavailable ? (
          <div className="p-8 flex flex-col items-center text-center opacity-60">
            {image && (
              <div className="relative w-full h-48 mb-6 rounded-lg overflow-hidden bg-zinc-800/30">
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            )}
            <h3 className="text-2xl font-bold text-white mb-3">{name}</h3>
            <div className="text-lg text-zinc-400 mb-4">
              <span className="text-3xl font-bold text-white">{price}</span>
              <span className="ml-2">{currency}</span>
            </div>
            <span className="px-6 py-2 bg-zinc-800 text-zinc-400 rounded-lg text-sm font-medium">
              Unavailable
            </span>
          </div>
        ) : (
          <div className="p-8 flex flex-col h-full">
            {image && (
              <div className="relative w-full h-48 mb-6 mx-auto rounded-lg overflow-hidden bg-zinc-800/30">
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            )}
            <h3 className="text-2xl font-bold text-white mb-2 text-center">{name}</h3>
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-white mb-1">{price}</div>
              <div className="text-sm text-zinc-400">{currency}</div>
            </div>
            {description && (
              <p className="text-zinc-400 text-center mb-6 text-sm leading-relaxed">
                {description}
              </p>
            )}
            {features.length > 0 && (
              <div className="mb-6 grow">
                <h4 className="text-sm font-semibold text-white mb-3">What&apos;s included</h4>
                <ul className="space-y-2">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-green-500 mt-0.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Link
              href={sellauthUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <button className="w-full bg-white text-black font-semibold py-3 px-6 rounded-lg hover:bg-zinc-200 transition-colors duration-200 mb-3 flex items-center justify-center gap-2">
                <span>Purchase {name}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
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
            <p className="text-xs text-zinc-500 text-center">{paymentMethods}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
