"use client";

import Link from 'next/link';
import Header from '@/components/Header';
import Background from '@/components/Background';
import Text from '@/components/Text';

export default function NotFound() {
  return (
    <>
      <Header />
      <Background />
      
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="text-center space-y-6">
          <h1 className="text-9xl font-bold text-white/10 select-none">
            404
          </h1>
          
          <div className="space-y-3 -mt-8">
            <h2 className="text-4xl font-bold text-white">
              Page Not Found
            </h2>
            <Text className="text-lg text-zinc-400 max-w-md mx-auto">
              Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or deleted.
            </Text>
          </div>
          
          <div className="flex gap-4 justify-center pt-4">
            <Link
              href="/"
              className="bg-blue-600 text-white font-sans font-normal rounded-lg hover:bg-blue-500 px-6 py-3 transition-all duration-300"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

