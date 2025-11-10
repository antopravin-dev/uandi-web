"use client";

import { Calendar, User, ArrowRight } from "lucide-react";
import { newsItems } from "@/app/data/newsData";
export default function NewsPage() {

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Announcement": "#cb0100",
      "News": "#3498db",
      "Event": "#f39c12",
      "Success Story": "#27ae60",
      "Achievement": "#9b59b6",
      "Partnership": "#2c3e50"
    };
    return colors[category] || "#2c3e50";
  };

  const featuredNews = newsItems.find(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30">
      {/* Hero Section */}
      <section className="relative pt-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
              style={{
                background: "linear-gradient(135deg, #cb0100, #2c3e50)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              News & Updates
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Stay connected with our latest news, events, success stories, and updates from U&I Coimbatore.
            </p>
          </div>
        </div>
      </section>

      {/* Featured News */}
      {featuredNews && (
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Story</h2>
              <div className="w-24 h-1"
                style={{
                  background: "linear-gradient(90deg, #cb0100, #2c3e50)"
                }}
              />
            </div>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden"
              style={{
                border: "1px solid rgba(203, 1, 0, 0.1)"
              }}
            >
              <div className="md:flex">
                <div className="md:w-1/2 h-64 md:h-auto">
                  <img
                    src={featuredNews.image}
                    alt={featuredNews.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                      style={{
                        background: getCategoryColor(featuredNews.category)
                      }}
                    >
                      {featuredNews.category}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredNews.date}</span>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold mb-4" style={{ color: "#2c3e50" }}>
                    {featuredNews.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                    {featuredNews.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      <span>{featuredNews.author}</span>
                    </div>
                    <button
                      className="flex items-center gap-2 px-6 py-2 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg, #cb0100, #a50100)",
                        boxShadow: "0 4px 15px rgba(203, 1, 0, 0.3)"
                      }}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* News Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Latest Updates</h2>
            <div className="w-24 h-1"
              style={{
                background: "linear-gradient(90deg, #cb0100, #2c3e50)"
              }}
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularNews.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                style={{
                  border: "1px solid rgba(203, 1, 0, 0.1)"
                }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{
                      background: getCategoryColor(item.category)
                    }}
                  >
                    {item.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <Calendar className="w-3 h-3" />
                    <span>{item.date}</span>
                  </div>
                  <h3
                    className="text-xl font-bold mb-3 line-clamp-2"
                    style={{
                      color: "#2c3e50"
                    }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3 text-sm">
                    {item.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <User className="w-3 h-3" />
                      <span>{item.author}</span>
                    </div>
                    <button
                      className="flex items-center gap-1 text-sm font-semibold transition-colors duration-300 hover:gap-2"
                      style={{
                        color: "#cb0100"
                      }}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-6"
        style={{
          background: "linear-gradient(135deg, #cb0100, #2c3e50)"
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Stay Updated
          </h2>
          <p className="text-white/90 text-lg mb-8 leading-relaxed">
            Subscribe to our newsletter to receive the latest news, updates, and stories from U&I Coimbatore.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              className="px-8 py-3 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105 border-2 border-white/30"
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                backdropFilter: "blur(10px)"
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}