"use client";

import { ArrowUpRight, BarChart3 } from "lucide-react";

export default function FeatureBanners() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-12 lg:mt-16"
    >
      {/* Left Column */}
      <div className="space-y-4">
        {/* AI Solutions Section */}
        <div className="w-full h-[450px] lg:h-[561px] bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
          <div className="absolute right-0 top-0 w-[300px] lg:w-[400px] h-[300px] lg:h-[400px] bg-blue-400/30 rounded-full blur-3xl" />

          <div className="relative p-8 lg:p-16 text-white h-full flex flex-col justify-between">
            {/* Tags */}
            <div>
              <div className="flex gap-3 mb-8 lg:mb-12">
                <span className="px-4 py-2 border border-white rounded-full text-xs">
                  AI Solutions
                </span>
                <span className="px-4 py-2 border border-white rounded-full text-xs">
                  ML Models
                </span>
              </div>

              <h2 className="font-dm-sans text-2xl lg:text-[30px] leading-tight lg:leading-[35px] font-medium tracking-[-0.9px] max-w-[378px]">
                Transform your business with intelligent AI solutions and
                machine learning models
              </h2>
            </div>

            {/* Tech Icons + CTA */}
            <div className="flex items-center justify-between">
              <div className="flex gap-4 lg:gap-6">
                <div className="w-10 lg:w-12 h-10 lg:h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <div className="w-10 lg:w-12 h-10 lg:h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">ML</span>
                </div>
                <div className="w-10 lg:w-12 h-10 lg:h-12 bg-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">DL</span>
                </div>
                <div className="w-10 lg:w-12 h-10 lg:h-12 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">NLP</span>
                </div>
              </div>

              <button
                onClick={scrollToContact}
                className="w-[80px] lg:w-[94px] h-[70px] lg:h-[85px] bg-white rounded-2xl flex items-center justify-center hover:scale-105 transition-transform"
              >
                <div className="w-[45px] lg:w-[54px] h-[45px] lg:h-[54px] bg-gray-800 rounded-[20px] flex items-center justify-center">
                  <ArrowUpRight className="w-4 lg:w-5 h-4 lg:h-5 text-white" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* UI/UX Design Section */}
        <div className="w-full h-[280px] lg:h-[358px] bg-gradient-btn-1 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative p-6 lg:p-10 text-white h-full flex flex-col justify-between">
            <h2 className="font-dm-sans text-xl lg:text-[25px] font-medium max-w-[356px]">
              Beautiful UI/UX design that captivates and converts users
            </h2>
            <div className="self-start bg-white px-4 py-2 rounded text-gray-800 text-sm font-bold">
              UI/UX Design
            </div>
          </div>
        </div>

        {/* Success Metric Card */}
        <div className="w-full h-[140px] lg:h-[181px] bg-gradient-to-r from-purple-600 to-blue-500 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative p-6 lg:p-10 text-white h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl lg:text-[80px] font-bold tracking-[-2.4px]">
                100+
              </div>
              <p className="text-white/90 text-sm lg:text-base mt-2 lg:mt-4">
                Happy clients worldwide
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="space-y-4">
        {/* Full Stack Development Section */}
        <div className="w-full h-[450px] lg:h-[561px] bg-gray-900 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gray-900/80 to-transparent" />
          <div className="relative p-8 lg:p-16 text-white h-full flex flex-col">
            <BarChart3 className="w-10 lg:w-12 h-10 lg:h-12 mb-6 lg:mb-8" />
            <h3 className="text-xl lg:text-2xl font-semibold mb-2">
              Full Stack Development
            </h3>
            <p className="text-white/90">
              Building responsive and scalable web applications.
            </p>
          </div>
        </div>

        {/* Innovation Section */}
        <div className="w-full h-[450px] lg:h-[561px] bg-gray-900 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gray-900/80 to-transparent" />
          <div className="relative p-8 lg:p-16 text-white h-full flex flex-col">
            <BarChart3 className="w-10 lg:w-12 h-10 lg:h-12 mb-6 lg:mb-8" />
            <h3 className="text-xl lg:text-2xl font-semibold mb-2">
              Innovation
            </h3>
            <p className="text-white/90">
              Driving innovation through cutting-edge technology.
            </p>
          </div>
        </div>

        {/* Data Analytics Section */}
        <div className="w-full h-[280px] lg:h-[358px] bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 rounded-[25px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
          <div className="relative p-8 lg:p-16 text-white h-full flex flex-col">
            <BarChart3 className="w-10 lg:w-12 h-10 lg:h-12 mb-6 lg:mb-8" />
            <h3 className="text-xl lg:text-2xl font-semibold mb-2">
              Data Analytics
            </h3>
            <p className="text-white/90">
              Unlock insights from your data with advanced analytics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
