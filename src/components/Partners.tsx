"use client";

// Technology partners and tools we work with
const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "AI/ML" },
  { name: "TensorFlow", category: "ML" },
  { name: "AWS", category: "Cloud" },
  { name: "MongoDB", category: "Database" },
  { name: "TypeScript", category: "Language" },
];

export default function Partners() {
  return (
    <section className="py-12 lg:py-20 mt-12 lg:mt-16">
      {/* Section Header */}
      <div className="text-center mb-12 lg:mb-16">
        <p className="text-gray-600 text-sm tracking-wider mb-6 lg:mb-8">
          [ technologies ]
        </p>
        <h2 className="font-sora text-3xl lg:text-[60px] leading-tight lg:leading-[70px] font-normal text-gray-900 tracking-[-3px] max-w-[1000px] mx-auto">
          Cutting-edge technologies we use to build your solutions
        </h2>
      </div>

      {/* Technology Logos Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-6 lg:gap-8 opacity-70 hover:opacity-100 transition-opacity">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className="group flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-200 p-6 lg:p-8 hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
          >
            {/* Tech Icon Placeholder - In a real implementation, you'd use actual tech logos */}
            <div className="w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center mb-3 lg:mb-4 group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-sm lg:text-lg">
                {tech.name.charAt(0)}
              </span>
            </div>

            {/* Tech Name */}
            <h3 className="text-gray-800 font-semibold text-sm lg:text-base text-center group-hover:text-blue-600 transition-colors">
              {tech.name}
            </h3>

            {/* Category */}
            <p className="text-gray-500 text-xs lg:text-sm text-center mt-1">
              {tech.category}
            </p>
          </div>
        ))}
      </div>

      {/* Additional info */}
      <div className="text-center mt-12 lg:mt-16">
        <p className="text-gray-600 text-sm lg:text-base max-w-2xl mx-auto">
          We stay at the forefront of technology, continuously learning and
          adapting to ensure your projects are built with the most effective and
          modern solutions available.
        </p>
      </div>
    </section>
  );
}
