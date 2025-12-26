"use client";
import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import Header from '@/components/Header';
import Background from '@/components/Background';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Stats from '@/components/Stats';

export default function Home() {
  const router = useRouter();
  const featuresRef = useRef(null);

  const handleExploreClick = () => {
    router.push('/purchase');
  };

  const handleLearnMoreClick = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Header home/>
      <Background/>

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        className="fixed top-0 left-0 w-full h-full object-cover -z-10 blur-sm opacity-20"
      >
        <source src="/source/examples/echovid.mp4" type="video/mp4" />
      </video>

      <main className="relative z-10">
        <Hero onExploreClick={handleExploreClick} onLearnMoreClick={handleLearnMoreClick} />
        <div ref={featuresRef}>
          <Features />
        </div>
        <Stats />
        
        {/* Call to Action Section */}
        <div className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Elevate your gaming experience. Your journey starts here.
            </h2>
            <Link
              href="/purchase"
              className="inline-flex items-center gap-2 bg-white text-black font-semibold px-8 py-4 rounded-lg hover:bg-zinc-200 transition-colors duration-200"
            >
              <span>Purchase now</span>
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
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
