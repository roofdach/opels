"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Background from "@/components/Background";
import Text from "@/components/Text";

const ERROR_ICON = "⚠";
const BUTTON_CLASS = "font-sans font-normal rounded-lg px-6 py-3 transition-all duration-300";

function ErrorButton({ onClick, children, isSecondary = false }) {
  return isSecondary ? (
    <Link
      href="/"
      className={`${BUTTON_CLASS} bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700 inline-flex items-center`}
    >
      {children}
    </Link>
  ) : (
    <button
      onClick={onClick}
      className={`${BUTTON_CLASS} bg-blue-600 text-white hover:bg-blue-500`}
    >
      {children}
    </button>
  );
}

export default function Error({ error, reset }) {
  const isDevelopment = process.env.NODE_ENV === "development";

  return (
    <>
      <Header />
      <Background />

      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="text-center space-y-6">
          <div className="text-9xl select-none">
            <span className="text-red-500/20">{ERROR_ICON}</span>
          </div>

          <div className="space-y-3 -mt-8">
            <h2 className="text-4xl font-bold text-white">Something Went Wrong</h2>
            <Text className="text-lg text-zinc-400 max-w-md mx-auto">
              An unexpected error occurred. Don&apos;t worry, it&apos;s not your fault. Try refreshing or go back home.
            </Text>

            {isDevelopment && (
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

          <div className="flex gap-4 justify-center pt-4">
            <ErrorButton onClick={() => reset()}>Try Again</ErrorButton>
            <ErrorButton isSecondary>Go Home</ErrorButton>
          </div>
        </div>
      </div>
    </>
  );
}

