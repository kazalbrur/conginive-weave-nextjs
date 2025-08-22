"use client";

import { ArrowUpRight, Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small projects",
    price: "Contact",
    period: "",
    features: [
      "Single page application",
      "Basic UI/UX design",
      "Responsive design",
      "1 month support",
    ],
    popular: false,
    buttonStyle: "border",
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses",
    price: "Contact",
    period: "",
    features: [
      "Full web application",
      "Custom UI/UX design",
      "Database integration",
      "3 months support",
      "SEO optimization",
    ],
    popular: true,
    buttonStyle: "filled",
  },
  {
    name: "Enterprise",
    description: "For large-scale projects",
    price: "Contact",
    period: "",
    features: [
      "Complex applications",
      "AI/ML integration",
      "Custom architecture",
      "6 months support",
      "Performance optimization",
    ],
    popular: false,
    buttonStyle: "border",
  },
  {
    name: "Custom",
    description: "Tailored to your needs",
    price: "Quote",
    period: "",
    features: [
      "Unlimited features",
      "Advanced AI solutions",
      "Mobile applications",
      "Ongoing support",
      "Dedicated team",
    ],
    popular: false,
    buttonStyle: "border",
  },
];

export default function PricingPlans() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-12 lg:py-20 mt-12 lg:mt-16">
      {/* Section Header */}
      <div className="text-center mb-12 lg:mb-16">
        <p className="text-gray-600 text-sm tracking-wider mb-6 lg:mb-8">
          [ pricing ]
        </p>
        <h2 className="font-sora text-3xl lg:text-[60px] leading-tight lg:leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[1015px] mx-auto">
          Choose the perfect plan for your project
        </h2>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1866px] mx-auto">
        {plans.map((plan) => (
          <div key={plan.name} className="relative">
            {/* Popular Badge */}
            {plan.popular && (
              <>
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-b-[25px] px-8 py-2 z-10 shadow-lg">
                  <span className="text-gray-700 font-semibold text-sm">
                    Most Popular
                  </span>
                </div>
                {/* Corner decorations */}
                <div
                  className="absolute -top-4 left-[74px] w-7 h-6 bg-white transform shadow-lg"
                  style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
                />
                <div
                  className="absolute -top-4 right-[74px] w-7 h-6 bg-white transform shadow-lg"
                  style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
                />
              </>
            )}

            {/* Card */}
            <div
              className={`w-full h-[550px] lg:h-[676px] rounded-[25px] border p-8 lg:p-12 relative transition-all hover:shadow-lg ${
                plan.popular
                  ? "bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200 scale-105"
                  : "bg-white border-gray-300 hover:border-blue-300"
              }`}
            >
              {/* Plan Header */}
              <div className="mb-6 lg:mb-8">
                <h3 className="font-sora text-2xl lg:text-[40px] leading-tight lg:leading-[24px] font-normal text-gray-900 tracking-[-1.2px] mb-4 lg:mb-6">
                  {plan.name}
                </h3>
                <p
                  className={`text-base font-semibold tracking-[-0.48px] ${
                    plan.popular ? "text-gray-900" : "text-gray-600"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <div className="mb-8 lg:mb-12">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center text-gray-700 font-medium text-sm lg:text-base"
                    >
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div className="mb-6 lg:mb-8">
                <div className="flex items-baseline">
                  <span className="font-sora text-3xl lg:text-[60px] leading-none lg:leading-[60px] font-bold text-gray-900 tracking-[-1.8px]">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="font-sora text-lg lg:text-[20px] font-bold text-gray-900 tracking-[-0.6px] ml-1">
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={scrollToContact}
                className={`w-full h-[60px] lg:h-[66px] rounded-2xl flex items-center justify-center gap-2 transition-all hover:scale-105 ${
                  plan.buttonStyle === "filled"
                    ? "bg-gradient-btn-1 text-white shadow-lg"
                    : "border border-gray-300 text-gray-700 hover:border-blue-400 hover:bg-blue-50"
                }`}
              >
                <span className="text-sm font-medium">Get Started</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
