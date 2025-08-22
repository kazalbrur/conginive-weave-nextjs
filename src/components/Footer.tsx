"use client";

import {
  ArrowUpRight,
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import ContactForm from "./ContactForm";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-ai-dark rounded-[25px] relative overflow-hidden"
    >
      {/* Background Glow Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-0 w-[600px] lg:w-[800px] h-[300px] lg:h-[400px] bg-ai-teal/20 rounded-full blur-[200px]" />
        <div className="absolute bottom-40 right-0 w-[400px] lg:w-[600px] h-[200px] lg:h-[300px] bg-purple-500/20 rounded-full blur-[200px]" />
      </div>

      <div className="relative">
        {/* Main CTA Section */}
        <div className="px-6 lg:px-16 py-12 lg:py-20 border-b border-gray-600">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
            <div>
              <h2 className="font-sora text-3xl md:text-5xl lg:text-[80px] leading-tight md:leading-[70px] lg:leading-[90px] font-normal tracking-[-2.4px] gradient-text-3 max-w-[862px]">
                Ready to transform your business with AI & technology?
              </h2>
            </div>

            <button
              onClick={scrollToContact}
              className="border border-gradient-btn-1 rounded-2xl px-6 py-4 flex items-center gap-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Get a Quote
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Contact Section */}
        <div className="px-6 lg:px-16 py-12 lg:py-20 border-b border-gray-600">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Left - Contact Information */}
            <div className="w-full lg:w-[567px] space-y-8 lg:space-y-12">
              <div>
                <p className="text-white/70 text-sm tracking-wider mb-6 lg:mb-8">
                  [ get in touch ]
                </p>
                <h3 className="font-sora text-3xl lg:text-[60px] leading-tight lg:leading-[70px] font-normal text-white tracking-[-1.8px] mb-6 lg:mb-8">
                  Let's discuss your next project
                </h3>
                <p className="text-white/80 text-sm lg:text-base leading-relaxed lg:leading-[30px] max-w-[508px]">
                  Ready to bring your ideas to life? Contact CognitiveWeave
                  today and let's create something amazing together.
                </p>
              </div>

              {/* Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                {/* Email */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">
                    Email
                  </h4>
                  <p className="text-white font-semibold text-base leading-[28px]">
                    contact@cognitiveweave.com
                  </p>
                  <div className="w-24 h-[1px] bg-white mt-4" />
                </div>

                {/* Phone */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">
                    Phone
                  </h4>
                  <p className="text-white font-semibold text-base leading-[28px]">
                    +1 (555) 123-4567
                    <br />
                    Available 24/7
                  </p>
                </div>

                {/* Location */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">
                    Location
                  </h4>
                  <p className="text-white font-semibold text-base leading-[28px]">
                    Global Remote Team
                    <br />
                    Serving clients worldwide
                  </p>
                </div>

                {/* Social */}
                <div>
                  <h4 className="text-white font-bold text-lg leading-[40px] mb-4">
                    Follow Us
                  </h4>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="text-white hover:text-ai-teal transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="text-white hover:text-ai-teal transition-colors"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="text-white hover:text-ai-teal transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="text-white hover:text-ai-teal transition-colors"
                    >
                      <Youtube className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="flex-1">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Links Section */}
        <div className="px-6 lg:px-16 py-8 lg:py-12 border-b border-gray-600">
          <div className="flex flex-col sm:flex-row justify-between gap-8">
            {/* Logo */}
            <div>
              <button
                onClick={scrollToTop}
                className="text-white text-2xl lg:text-[27px] font-normal hover:text-ai-teal transition-colors"
              >
                CognitiveWeave
              </button>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-semibold text-xl leading-[30px] mb-6">
                Services
              </h4>
              <div className="w-12 h-[1px] bg-white mb-6" />
              <ul className="space-y-1 text-white text-base leading-[30px]">
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  AI Development
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  Full-Stack Development
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  Mobile Apps
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  UI/UX Design
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  Consulting
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-semibold text-xl leading-[30px] mb-6">
                Company
              </h4>
              <ul className="space-y-1 text-white text-base leading-[30px]">
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  About Us
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  Our Work
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  Careers
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  Blog
                </li>
                <li className="hover:text-ai-teal transition-colors cursor-pointer">
                  Contact
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="px-6 lg:px-16 py-8 lg:py-12">
          <div className="text-center mb-12 lg:mb-16">
            <div className="text-6xl lg:text-[150px] leading-none lg:leading-[70px] font-bold tracking-[-7.5px] text-transparent bg-gradient-to-r from-white/20 to-white/10 bg-clip-text">
              since 2024
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <div className="flex items-center gap-4">
              <div className="w-8 h-[1px] bg-gray-400" />
              <p className="text-gray-400">
                ©CognitiveWeave 2024. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-gray-400">Privacy Policy | Terms of Service</p>
              <div className="w-20 h-[1px] bg-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
