import { ArrowUpRight, Home, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Graphic */}
        <div className="relative mb-8">
          <div className="text-[120px] lg:text-[200px] font-bold text-transparent bg-gradient-btn-1 bg-clip-text leading-none">
            404
          </div>
          <div className="absolute inset-0 text-[120px] lg:text-[200px] font-bold text-gray-200 -z-10 transform translate-x-2 translate-y-2">
            404
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-12">
          <h1 className="font-sora text-3xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-gray-600 text-lg lg:text-xl leading-relaxed max-w-lg mx-auto">
            Oops! The page you're looking for seems to have disappeared into the
            digital void. Let's get you back on track.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/"
            className="bg-gradient-btn-1 text-white px-8 py-4 rounded-2xl flex items-center gap-2 text-sm font-medium hover:shadow-lg transition-all transform hover:scale-105"
          >
            <Home className="w-4 h-4" />
            Go Home
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <Link
            href="/#contact"
            className="border border-gray-300 text-gray-700 px-8 py-4 rounded-2xl flex items-center gap-2 text-sm font-medium hover:bg-gray-50 hover:border-blue-400 transition-all"
          >
            <Search className="w-4 h-4" />
            Contact Support
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm mb-4">
            Looking for something specific?
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link
              href="/#services"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              Our Services
            </Link>
            <Link
              href="/#about"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/#pricing"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/#blog"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/#contact"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Brand Footer */}
        <div className="mt-12">
          <Link href="/" className="inline-block">
            <h2 className="text-2xl font-normal text-ai-dark hover:text-ai-purple transition-colors">
              CognitiveWeave
            </h2>
          </Link>
          <p className="text-gray-500 text-sm mt-2">
            AI & Full Stack Development Solutions
          </p>
        </div>
      </div>
    </div>
  );
}
