import Header from "@/components/Header";
import Background from "@/components/Background";

/**
 * Loading skeleton page component
 */
export default function Loading() {
  return (
    <>
      <Header />
      <Background />
      
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="text-center space-y-6">
          {/* Spinner */}
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 border-4 border-zinc-800 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          
          {/* Loading text */}
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white">
              Loading...
            </h2>
            <p className="text-zinc-400">
              Please wait a moment
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

