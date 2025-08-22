"use client";

import emailjs from "@emailjs/browser";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

interface FormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Replace these with your actual EmailJS credentials
      const serviceID =
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_xxxxxxx";
      const templateID =
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_xxxxxxx";
      const publicKey =
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "xxxxxxxxxxxxxxx";

      const templateParams = {
        from_name: formData.fullName,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: "contact@cognitiveweave.com",
      };

      await emailjs.send(serviceID, templateID, templateParams, publicKey);

      setSubmitStatus("success");
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-[25px] p-8 lg:p-12">
      <h3 className="font-plus-jakarta text-2xl lg:text-[28px] font-bold text-gray-900 tracking-[-0.84px] mb-8 lg:mb-12">
        Get in Touch
      </h3>

      {submitStatus === "success" && (
        <div className="mb-6 p-4 bg-green-100 border border-green-300 rounded-lg">
          <p className="text-green-700">
            Thank you! Your message has been sent successfully.
          </p>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mb-6 p-4 bg-red-100 border border-red-300 rounded-lg">
          <p className="text-red-700">
            Sorry, there was an error sending your message. Please try again.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
        <div>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full name"
            required
            className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            required
            className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows={6}
            required
            className="w-full px-6 py-4 border border-gray-300 rounded-[20px] text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-btn-1 text-white rounded-2xl px-6 py-4 flex items-center gap-2 text-sm font-medium hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? "Sending..." : "Send message"}
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </form>
    </div>
  );
}
