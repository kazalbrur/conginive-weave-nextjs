"use client";

import { ArrowUpRight, Play } from "lucide-react";

export default function Hero() {
  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="flex flex-col lg:flex-row gap-6 lg:gap-8 mt-6 lg:mt-8"
    >
      {/* Left Side - Text Content and Cards */}
      <div className="flex-1 space-y-6 lg:space-y-8">
        {/* Main Heading */}
        <div className="max-w-[782px]">
          <h1 className="font-sora text-3xl sm:text-4xl md:text-5xl lg:text-[60px] leading-tight sm:leading-[50px] md:leading-[60px] lg:leading-[70px] font-normal text-gray-900 tracking-[-1.8px] animate-fade-in">
            Transforming businesses with cutting-edge{" "}
            <span className="gradient-text-1">AI solutions</span>, full-stack
            development & innovative design
          </h1>

          {/* Discover Button */}
          <button
            onClick={scrollToServices}
            className="mt-6 lg:mt-8 bg-gradient-btn-1 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-2xl flex items-center gap-2 text-sm font-medium hover:shadow-lg transition-all transform hover:scale-105 animate-slide-up"
          >
            Discover Our Services
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Feature Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
          {/* Impact card */}
          <div className="w-full h-[250px] lg:h-[275px] bg-gradient-btn-1 rounded-[25px] relative overflow-hidden animate-scale-in">
            <div className="absolute inset-0 bg-black/40 rounded-[25px]" />
            <div className="relative p-6 lg:p-10 text-white h-full flex flex-col justify-between">
              <h3 className="font-sora text-xl lg:text-[25px] leading-tight lg:leading-[35px] font-normal tracking-[-0.75px] max-w-[218px]">
                How we're making an impact
              </h3>
              <div>
                <div className="font-sora text-4xl lg:text-[60px] leading-none lg:leading-[35px] font-bold tracking-[-1.8px] gradient-text-1">
                  500+
                </div>
                <p className="text-white/90 text-sm mt-2 lg:mt-4">
                  Successful projects delivered
                </p>
              </div>
            </div>
          </div>

          {/* Innovation card */}
          <div className="w-full h-[250px] lg:h-[274px] bg-gradient-3 rounded-[25px] relative overflow-hidden animate-scale-in">
            <div className="absolute right-0 top-0 w-[200px] lg:w-[294px] h-[200px] lg:h-[295px]">
              {/* Abstract graphic */}
              <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl" />
            </div>

            {/* Brand Logo */}
            <div className="absolute right-4 lg:right-8 top-1/2 transform -translate-y-1/2">
              <div className="w-20 lg:w-[123px] h-20 lg:h-[129px] bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl lg:text-2xl">
                  CW
                </span>
              </div>
            </div>

            <div className="relative p-6 lg:p-10 text-white h-full flex flex-col justify-between">
              <h3 className="font-sora text-xl lg:text-[25px] leading-tight lg:leading-[35px] font-normal tracking-[-0.75px] max-w-[225px]">
                Transforming ideas with CognitiveWeave Innovation
              </h3>

              <button
                onClick={scrollToServices}
                className="flex items-center gap-2 text-sm hover:gap-4 transition-all"
              >
                <span>Explore more</span>
                <div className="w-16 lg:w-[111px] h-[1px] bg-white" />
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Main Hero Image */}
      <div className="w-full lg:w-[907px] h-[400px] sm:h-[500px] lg:h-[855px] bg-gray-300 rounded-[25px] relative overflow-hidden">
        {/* Hero background */}
        <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-cyan-400" />

        {/* Team showcase overlay */}
        <div className="absolute bottom-4 right-4 w-[280px] sm:w-[400px] lg:w-[500px] h-[120px] lg:h-[174px] bg-white/90 backdrop-blur-md rounded-[25px] p-3 lg:p-4 flex gap-3 lg:gap-4">
          <div className="w-[100px] lg:w-[190px] h-full bg-gradient-btn-1 rounded-[20px] relative overflow-hidden flex items-center justify-center">
            <Play className="w-6 lg:w-8 h-6 lg:h-8 text-white fill-white" />
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <div className="text-3xl lg:text-[50px] font-sora font-semibold leading-none lg:leading-[35px] tracking-[-1.5px] gradient-text-3">
              50+
            </div>
            <p className="text-gray-700 text-sm lg:text-xl font-sora tracking-[-0.6px] mt-1 lg:mt-2">
              Expert developers & designers
            </p>
          </div>
        </div>

        {/* Innovation overlay */}
        <div className="absolute bottom-16 lg:bottom-20 left-4 lg:left-20">
          <h2 className="font-sora text-2xl lg:text-[40px] leading-tight lg:leading-[40px] font-semibold tracking-[-1.2px] text-white max-w-[237px]">
            Innovation through AI & Technology
          </h2>
        </div>
      </div>
    </section>
  );
}
