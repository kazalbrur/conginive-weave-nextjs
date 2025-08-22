"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const steps = [
  {
    number: "01",
    label: "[ discovery ]",
    title: "Project Discovery",
    description:
      "We begin by understanding your business goals, target audience, and technical requirements through comprehensive consultation.",
  },
  {
    number: "02",
    label: "[ design ]",
    title: "Strategy & Design",
    description:
      "Our team creates detailed project strategies, wireframes, and designs that align with your vision and user needs.",
  },
  {
    number: "03",
    label: "[ development ]",
    title: "Development & Implementation",
    description:
      "Using cutting-edge technologies, we build your solution with clean code, best practices, and rigorous testing.",
  },
  {
    number: "04",
    label: "[ launch ]",
    title: "Launch & Support",
    description:
      "We deploy your solution and provide ongoing support, maintenance, and optimization to ensure continued success.",
  },
];

export default function HowItWorks() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % steps.length);
  };

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length);
  };

  return (
    <section className="py-12 lg:py-20 mt-12 lg:mt-16">
      {/* Section Header */}
      <div className="mb-12 lg:mb-16">
        <p className="text-gray-600 text-sm tracking-wider mb-6 lg:mb-8">
          [ how we work ]
        </p>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
          <h2 className="font-sora text-3xl lg:text-[60px] leading-tight lg:leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[1008px]">
            Our proven process for delivering exceptional results
          </h2>

          {/* Navigation */}
          <div className="border border-gray-300 rounded-2xl p-4 flex items-center gap-4">
            <button
              onClick={prevStep}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <span className="text-sm text-gray-500 min-w-[60px] text-center">
              {currentStep + 1} of {steps.length}
            </span>
            <button
              onClick={nextStep}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Steps Grid - Desktop */}
      <div className="hidden lg:grid grid-cols-4 gap-8 relative">
        {steps.map((step, index) => (
          <div key={step.number} className="relative">
            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <div className="absolute top-[40px] right-0 w-8 h-[2px] bg-gray-300 translate-x-8" />
            )}

            <div className="space-y-6">
              {/* Step Number */}
              <div className="text-6xl lg:text-[80px] leading-[50px] font-bold text-gray-200 stroke-2 stroke-gray-800">
                {step.number}
              </div>

              {/* Step Label */}
              <p className="text-gray-600 text-sm tracking-wider">
                {step.label}
              </p>

              {/* Step Title */}
              <h3 className="font-manrope text-xl font-semibold text-gray-900 leading-[35px] mb-4">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-gray-600 text-base leading-[30px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Steps Carousel - Mobile */}
      <div className="lg:hidden">
        <div className="bg-white rounded-[25px] border border-gray-200 p-8">
          <div className="text-center space-y-6">
            {/* Step Number */}
            <div className="text-[80px] leading-[50px] font-bold text-gray-200 stroke-2 stroke-gray-800">
              {steps[currentStep].number}
            </div>

            {/* Step Label */}
            <p className="text-gray-600 text-sm tracking-wider">
              {steps[currentStep].label}
            </p>

            {/* Step Title */}
            <h3 className="font-manrope text-2xl font-semibold text-gray-900 leading-[35px]">
              {steps[currentStep].title}
            </h3>

            {/* Step Description */}
            <p className="text-gray-600 text-base leading-[30px] max-w-[400px] mx-auto">
              {steps[currentStep].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
