"use client";

import Link from 'next/link';
import Header from '@/components/Header';
import Background from '@/components/Background';
import Text from '@/components/Text';

export default function Error({ error, reset }) {
  return (
    <>
      <Header />
      <Background />
      
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="text-center space-y-6">
          {/* Large error icon */}
          <div className="text-9xl select-none">
            <span className="text-red-500/20">⚠</span>
          </div>
          
          {/* Error message */}
          <div className="space-y-3 -mt-8">
            <h2 className="text-4xl font-bold text-white">
              Something Went Wrong
            </h2>
            <Text className="text-lg text-zinc-400 max-w-md mx-auto">
              An unexpected error occurred. Don&apos;t worry, it&apos;s not your fault. Try refreshing or go back home.
            </Text>
            
            {/* Error details (optional - only in development) */}
            {process.env.NODE_ENV === 'development' && (
              <details className="mt-4 text-left">
                <summary className="cursor-pointer text-sm text-zinc-500 hover:text-zinc-400">
                  Error details
                </summary>
                <pre className="mt-2 p-4 bg-zinc-900 rounded-lg text-xs text-red-400 overflow-auto max-w-2xl">
                  {error.message}
                </pre>
              </details>
            )}
          </div>
          
          {/* Action buttons */}
          <div className="flex gap-4 justify-center pt-4">
            <button
              onClick={() => reset()}
              className="bg-blue-600 text-white font-sans font-normal rounded-lg hover:bg-blue-500 px-6 py-3 transition-all duration-300"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="bg-zinc-800 text-white font-sans font-normal rounded-lg hover:bg-zinc-700 px-6 py-3 transition-all duration-300 border border-zinc-700 inline-flex items-center"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

