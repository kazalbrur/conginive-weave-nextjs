"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "CognitiveWeave transformed our business with their AI solutions. The team delivered beyond our expectations, creating intelligent systems that automated our processes and provided valuable insights. Outstanding work!",
    author: "Sarah Johnson",
    position: "CEO of TechStart Inc.",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The full-stack development expertise at CognitiveWeave is remarkable. They built our complex web application with precision, delivering a scalable solution that handles our growing user base effortlessly.",
    author: "Michael Chen",
    position: "CTO of InnovateLab",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "Working with CognitiveWeave on our mobile app was a game-changer. Their UI/UX design and development skills created an app that our users love. Highly recommended!",
    author: "Emily Rodriguez",
    position: "Product Manager at StartupX",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const current = testimonials[currentTestimonial];

  return (
    <section className="flex flex-col lg:flex-row mt-12 lg:mt-16 min-h-[400px] lg:h-[793px] gap-4 lg:gap-0">
      {/* Left Side - Testimonial */}
      <div className="w-full lg:w-[1119px] bg-ai-dark rounded-[25px] relative p-8 lg:p-16 flex flex-col justify-between min-h-[400px] lg:h-auto">
        {/* Quote Marks */}
        <div className="flex gap-4 mb-8">
          <div className="w-2 lg:w-3 h-8 lg:h-10 bg-white rounded-full transform rotate-[30deg]" />
          <div className="w-2 lg:w-3 h-6 lg:h-7 bg-white rounded-full transform rotate-[30deg]" />
        </div>

        {/* Rating Stars */}
        <div className="flex gap-1 mb-6">
          {[...Array(current.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
          ))}
        </div>

        {/* Testimonial Text */}
        <div className="flex-1 flex items-center">
          <blockquote className="font-sora text-lg lg:text-[25px] leading-relaxed lg:leading-[35px] font-normal text-white tracking-[-0.75px] max-w-[849px]">
            "{current.quote}"
          </blockquote>
        </div>

        {/* Attribution */}
        <div className="mb-6 lg:mb-8">
          <p className="text-white font-semibold text-base lg:text-lg">
            {current.author}
          </p>
          <p className="text-white/80 text-sm lg:text-base">
            {current.position}
          </p>
        </div>

        {/* Navigation */}
        <div className="self-start bg-white rounded-full px-6 lg:px-8 py-3 lg:py-4 flex items-center gap-4">
          <button
            onClick={prevTestimonial}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-4 lg:w-5 h-4 lg:h-5 text-gray-800" />
          </button>
          <span className="text-gray-600 text-sm min-w-[60px] text-center">
            {currentTestimonial + 1} of {testimonials.length}
          </span>
          <button
            onClick={nextTestimonial}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronRight className="w-4 lg:w-5 h-4 lg:h-5 text-gray-800" />
          </button>
        </div>
      </div>

      {/* Right Side - Stats and Info */}
      <div className="w-full lg:w-[740px] bg-gradient-3 rounded-[25px] relative overflow-hidden min-h-[400px] lg:h-auto">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-50">
          <div className="w-full h-full bg-gradient-to-br from-ai-teal to-ai-light-blue" />
        </div>

        <div className="relative p-8 lg:p-16 h-full flex flex-col justify-between text-white">
          {/* Section Label */}
          <p className="text-white/80 text-sm tracking-wider mb-6 lg:mb-8">
            [ testimonials ]
          </p>

          {/* Main Heading */}
          <h2 className="font-sora text-3xl lg:text-[60px] leading-tight lg:leading-[70px] font-normal tracking-[-3px] max-w-[656px] mb-auto">
            What our clients say about our work
          </h2>

          {/* Stats */}
          <div className="mt-auto">
            <div className="text-6xl lg:text-[100px] leading-none lg:leading-[50px] font-bold tracking-[-5px] text-cyan-300 mb-4">
              100+
            </div>
            <p className="text-white font-semibold text-lg lg:text-xl">
              Satisfied clients worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
