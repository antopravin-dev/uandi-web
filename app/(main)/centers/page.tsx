"use client";

import { MapPin, Users, Calendar, Star, Heart } from "lucide-react";

export default function CentersPage() {
  const centers = [
    {
      id: 1,
      name: "Mount Carmel 1",
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=300&fit=crop&crop=center",
      description: "A loving home providing care and education for children in need. Our longest-running center, Mount Carmel 1 has been a beacon of hope for over three decades.",
      stats: "120+ Children",
      established: "Since 1985",
      location: "Coimbatore, Tamil Nadu",
      programs: ["Education", "Healthcare", "Life Skills"],
      rating: 4.9
    },
    {
      id: 2,
      name: "Mount Carmel 2",
      image: "https://images.unsplash.com/photo-1600792170156-7fdc12ed6733?w=400&h=300&fit=crop&crop=center",
      description: "Safe haven nurturing young minds and hearts with dedicated care. This center focuses on holistic development and academic excellence.",
      stats: "85+ Children",
      established: "Since 1992",
      location: "Coimbatore, Tamil Nadu",
      programs: ["Education", "Arts & Crafts", "Sports"],
      rating: 4.8
    },
    {
      id: 3,
      name: "Don Bosco",
      image: "https://images.unsplash.com/photo-1739242621239-af87dca49b5f?w=400&h=300&fit=crop&crop=center",
      description: "Building character and providing hope for tomorrow's leaders. Don Bosco emphasizes values-based education and leadership development.",
      stats: "95+ Children",
      established: "Since 1978",
      location: "Coimbatore, Tamil Nadu",
      programs: ["Education", "Vocational Training", "Mentorship"],
      rating: 4.9
    },
    {
      id: 4,
      name: "Mariyalaya",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop&crop=center",
      description: "A home where children find love, support and guidance daily. Mariyalaya creates a family-like environment for every child.",
      stats: "110+ Children",
      established: "Since 1988",
      location: "Coimbatore, Tamil Nadu",
      programs: ["Education", "Counseling", "Recreation"],
      rating: 4.7
    },
    {
      id: 5,
      name: "Open Hands",
      image: "https://images.unsplash.com/photo-1735966329265-6b57ed8dd2ef?w=400&h=300&fit=crop&crop=center",
      description: "Opening doors to bright futures for every child with compassion. Open Hands focuses on inclusive education and special needs support.",
      stats: "75+ Children",
      established: "Since 1995",
      location: "Coimbatore, Tamil Nadu",
      programs: ["Education", "Special Needs Support", "Therapy"],
      rating: 4.8
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30">
      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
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
              Our Learning Centers
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Safe havens where children find love, care, and hope for a brighter future. Each center is a home away from home.
            </p>
          </div>
        </div>
      </section>

      {/* Centers Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {centers.map((center) => (
              <div
                key={center.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                style={{
                  border: "1px solid rgba(203, 1, 0, 0.1)"
                }}
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={center.image}
                    alt={center.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(135deg, rgba(203, 1, 0, 0.3), rgba(44, 62, 80, 0.3))"
                    }}
                  />

                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-700 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {center.established}
                  </div>

                  {/* Rating */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-700 flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    {center.rating}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{
                      color: "#2c3e50"
                    }}
                  >
                    {center.name}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {center.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{center.stats}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{center.location}</span>
                    </div>
                  </div>

                  {/* Programs */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {center.programs.map((program, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: "linear-gradient(135deg, rgba(203, 1, 0, 0.1), rgba(44, 62, 80, 0.1))",
                          color: "#2c3e50"
                        }}
                      >
                        {program}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    className="w-full py-2.5 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #cb0100, #a50100)",
                      boxShadow: "0 4px 15px rgba(203, 1, 0, 0.3)"
                    }}
                    onMouseEnter={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.background = "linear-gradient(135deg, #a50100, #8b0000)";
                    }}
                    onMouseLeave={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.background = "linear-gradient(135deg, #cb0100, #a50100)";
                    }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-6"
        style={{
          background: "linear-gradient(135deg, #cb0100, #2c3e50)"
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Making a Difference Together
          </h2>
          <p className="text-white/90 text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            Across all our centers, we're providing a safe, nurturing environment where children can learn, grow, and thrive. Every center is staffed with dedicated volunteers and caregivers committed to making a lasting impact.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { number: "5", label: "Active Centers" },
              { number: "485+", label: "Children Served" },
              { number: "30+", label: "Years Combined" },
              { number: "100%", label: "Dedicated Care" }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-xl backdrop-blur-sm bg-white/10 border border-white/20"
              >
                <div className="text-3xl md:text-4xl font-bold mb-1 text-white">
                  {stat.number}
                </div>
                <div className="text-white/90 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}