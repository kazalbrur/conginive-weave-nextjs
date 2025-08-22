"use client";

import { ArrowUpRight, Calendar, User } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    date: "Dec 15, 2024",
    author: "CognitiveWeave Team",
    title: "How AI is Revolutionizing Business Operations in 2024",
    category: "/ AI / Business /",
    excerpt:
      "Discover the latest AI trends and how businesses are leveraging artificial intelligence to streamline operations and drive growth.",
    image: "gradient-bg",
    featured: true,
  },
  {
    id: 2,
    date: "Dec 10, 2024",
    author: "Tech Team",
    title: "Full-Stack Development Best Practices for Modern Web Apps",
    category: "/ Development / Web /",
    excerpt:
      "Learn essential best practices for building scalable, maintainable full-stack applications using modern technologies.",
    image: "tech-bg",
  },
  {
    id: 3,
    date: "Dec 5, 2024",
    author: "Design Team",
    title: "UI/UX Design Trends That Will Dominate 2025",
    category: "/ Design / UX /",
    excerpt:
      "Explore the upcoming design trends that will shape user experiences and interface design in the coming year.",
    image: "design-bg",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-12 lg:py-20 mt-12 lg:mt-16">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 lg:mb-16 gap-8">
        <div>
          <p className="text-gray-600 text-sm tracking-wider mb-6 lg:mb-8">
            [ insights ]
          </p>
          <h2 className="font-sora text-3xl lg:text-[60px] leading-tight lg:leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[863px]">
            Latest insights on AI, development & design
          </h2>
        </div>

        {/* More Articles Button */}
        <button className="border border-gray-300 rounded-2xl px-6 lg:px-8 py-3 lg:py-4 flex items-center gap-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-blue-400 transition-all">
          View All Articles
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="group cursor-pointer">
            {/* Post Image */}
            <div className="relative w-full h-[250px] lg:h-[342px] rounded-t-[25px] overflow-hidden mb-0">
              {/* Image Background */}
              <div
                className={`w-full h-full transition-transform group-hover:scale-105 duration-300 ${
                  post.image === "gradient-bg"
                    ? "bg-gradient-to-br from-blue-400 to-purple-500"
                    : post.image === "tech-bg"
                    ? "bg-gradient-to-br from-gray-600 to-gray-800"
                    : "bg-gradient-to-br from-indigo-500 to-blue-600"
                }`}
              />

              {/* Date Badge */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-white rounded-b-[25px] px-6 lg:px-8 py-2 lg:py-3 z-10 shadow-lg">
                <div className="flex items-center gap-2 text-gray-500 text-xs lg:text-sm text-center whitespace-nowrap">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </div>
              </div>

              {/* Corner decorations for date badge */}
              <div
                className="absolute bottom-0 left-[calc(50%-100px)] w-6 h-6 bg-white transform shadow-lg"
                style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
              />
              <div
                className="absolute bottom-0 right-[calc(50%-100px)] w-6 h-6 bg-white transform shadow-lg"
                style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              />
            </div>

            {/* Post Content */}
            <div className="bg-white border border-gray-200 border-t-0 rounded-b-[25px] p-6 lg:p-12 pt-8 lg:pt-16 group-hover:shadow-lg transition-shadow">
              {/* Featured indicator */}
              {post.featured && (
                <div className="absolute top-[240px] lg:top-[320px] right-8">
                  <div className="w-8 lg:w-10 h-6 lg:h-8 bg-gradient-btn-1 rounded flex items-center justify-center">
                    <div className="w-2 lg:w-3 h-2 lg:h-3 bg-white rounded-full" />
                  </div>
                </div>
              )}

              {/* Category */}
              <p className="text-gray-500 text-xs lg:text-sm mb-4">
                {post.category}
              </p>

              {/* Post Title */}
              <h3 className="font-sora text-xl lg:text-[25px] leading-tight lg:leading-[35px] font-normal text-gray-900 tracking-[-0.75px] mb-4 lg:mb-6 group-hover:text-blue-600 transition-colors">
                {post.featured ? (
                  <span className="underline decoration-2 underline-offset-4">
                    {post.title}
                  </span>
                ) : (
                  post.title
                )}
              </h3>

              {/* Excerpt */}
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed mb-6">
                {post.excerpt}
              </p>

              {/* Author */}
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <User className="w-3 h-3" />
                <span>{post.author}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
