"use client";

import { ArrowUpRight, Code, Palette, Smartphone } from "lucide-react";
import { useState } from "react";

const tabs = [
  {
    id: "ai",
    title: "AI & Machine Learning Solutions",
    icon: <Code className="w-8 lg:w-12 h-8 lg:h-12 text-gray-400" />,
    content: {
      title: "Intelligent AI solutions for business transformation",
      description:
        "We develop cutting-edge artificial intelligence and machine learning solutions that automate processes, provide insights, and drive innovation. Our AI expertise spans natural language processing, computer vision, predictive analytics, and intelligent automation.",
      details:
        "From chatbots and recommendation systems to complex neural networks and deep learning models, we create AI solutions that deliver real business value and competitive advantages.",
    },
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    icon: <Code className="w-8 lg:w-12 h-8 lg:h-12 text-blue-500" />,
    content: {
      title: "Modern web applications built with cutting-edge technology",
      description:
        "We create robust, scalable web applications using the latest technologies including React, Next.js, Node.js, Python, and cloud platforms. Our full-stack expertise ensures seamless integration between frontend and backend systems.",
      details:
        "Whether it's a simple website or a complex enterprise application, we deliver solutions that are fast, secure, and user-friendly, with responsive design and optimal performance across all devices.",
    },
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    icon: <Smartphone className="w-8 lg:w-12 h-8 lg:h-12 text-gray-400" />,
    content: {
      title: "Native and cross-platform mobile applications",
      description:
        "We develop high-performance mobile applications for iOS and Android using React Native, Flutter, and native technologies. Our mobile solutions are designed for optimal user experience and performance.",
      details:
        "From concept to deployment, we handle the entire mobile development lifecycle, ensuring your app stands out in the crowded app stores with exceptional design and functionality.",
    },
  },
  {
    id: "design",
    title: "UI/UX Design Excellence",
    icon: <Palette className="w-8 lg:w-12 h-8 lg:h-12 text-gray-400" />,
    content: {
      title: "Beautiful designs that convert and engage users",
      description:
        "Our design team creates intuitive, engaging user interfaces and experiences that not only look beautiful but also drive conversions and user engagement. We focus on user-centered design principles and modern aesthetics.",
      details:
        "Through comprehensive user research, wireframing, prototyping, and testing, we ensure every design decision is backed by data and optimized for your target audience.",
    },
  },
];

export default function Capabilities() {
  const [activeTab, setActiveTab] = useState("fullstack");

  const activeTabData = tabs.find((tab) => tab.id === activeTab) || tabs[1];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="bg-ai-dark rounded-[25px] py-12 lg:py-20 px-6 lg:px-16 mt-12 lg:mt-16"
    >
      {/* Section Header */}
      <div className="text-center mb-12 lg:mb-16">
        <p className="text-white/70 text-sm tracking-wider mb-6 lg:mb-8">
          [ capabilities ]
        </p>
        <h2 className="font-sora text-3xl lg:text-[60px] leading-tight lg:leading-[70px] font-normal text-white tracking-[-3px] max-w-[746px] mx-auto">
          Our expertise in AI, development & design
        </h2>
      </div>

      {/* Tabs and Content */}
      <div className="max-w-[1331px] mx-auto">
        {/* Tab Buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6 lg:mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full h-[120px] lg:h-[147px] rounded-[25px] border border-gray-600 p-4 lg:p-8 flex flex-col lg:flex-row items-center gap-4 lg:gap-6 transition-all ${
                activeTab === tab.id
                  ? "bg-gray-700 border-blue-500"
                  : "bg-gray-800 hover:bg-gray-700"
              }`}
            >
              <div
                className={
                  activeTab === tab.id ? "text-blue-500" : "text-gray-400"
                }
              >
                {tab.icon}
              </div>
              <span
                className={`font-sora text-sm lg:text-xl leading-tight lg:leading-[25px] tracking-[-0.6px] text-center lg:text-left ${
                  activeTab === tab.id ? "text-white" : "text-gray-400"
                }`}
              >
                {tab.title}
              </span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-gray-800 border border-gray-600 rounded-[25px] p-6 lg:p-8 min-h-[500px] lg:min-h-[653px] flex flex-col lg:flex-row">
          {/* Left Side - Image */}
          <div className="w-full lg:w-[522px] h-[300px] lg:h-[629px] bg-gray-600 rounded-[25px] relative overflow-hidden mb-6 lg:mb-0 lg:mr-8">
            {/* Content visualization */}
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600" />

            {/* Abstract overlay */}
            <div className="absolute bottom-0 right-0 w-[250px] lg:w-[400px] h-[300px] lg:h-[500px] bg-gradient-to-t from-blue-400/60 to-transparent" />
          </div>

          {/* Right Side - Content */}
          <div className="flex-1 lg:pl-8">
            <h3 className="font-sora text-2xl lg:text-[40px] leading-tight lg:leading-[45px] font-normal text-white/95 tracking-[-1.2px] mb-6 lg:mb-8 max-w-[588px]">
              {activeTabData.content.title}
            </h3>

            <div className="mb-8 lg:mb-12">
              <p className="text-white font-semibold text-sm lg:text-base leading-relaxed lg:leading-[30px] mb-4 max-w-[595px]">
                {activeTabData.content.description}
              </p>
              <p className="text-white/80 text-sm lg:text-base leading-relaxed lg:leading-[30px] max-w-[595px]">
                {activeTabData.content.details}
              </p>
            </div>

            {/* CTA Button */}
            <button
              onClick={scrollToContact}
              className="border border-transparent bg-gradient-to-r from-ai-purple to-ai-cyan bg-clip-border rounded-2xl px-6 py-4 relative inline-flex items-center gap-2 text-sm text-white font-medium hover:scale-105 transition-transform"
            >
              <div className="absolute inset-[1px] bg-gray-800 rounded-2xl flex items-center justify-center px-6 py-3">
                <span className="mr-8">Learn More</span>
                <ArrowUpRight className="w-3 h-3" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
