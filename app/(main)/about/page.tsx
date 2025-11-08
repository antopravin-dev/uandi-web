"use client";

import { Heart, Users, BookOpen, Target, Award, Sparkles } from "lucide-react";

export default function AboutPage() {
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
              About U&I Coimbatore
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Empowering lives and building futures through education, community support, and meaningful connections.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="relative p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(203, 1, 0, 0.05), rgba(203, 1, 0, 0.02))",
                border: "1px solid rgba(203, 1, 0, 0.1)"
              }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full mr-4"
                  style={{
                    background: "linear-gradient(135deg, #cb0100, #a50100)"
                  }}
                >
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2
                  className="text-3xl font-bold"
                  style={{
                    color: "#cb0100"
                  }}
                >
                  Our Mission
                </h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To empower underserved children and communities through quality education, mentorship, and holistic development programs. We believe every child deserves access to opportunities that unlock their potential and create lasting positive change.
              </p>
            </div>

            {/* Vision */}
            <div className="relative p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(44, 62, 80, 0.05), rgba(44, 62, 80, 0.02))",
                border: "1px solid rgba(44, 62, 80, 0.1)"
              }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full mr-4"
                  style={{
                    background: "linear-gradient(135deg, #2c3e50, #34495e)"
                  }}
                >
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h2
                  className="text-3xl font-bold"
                  style={{
                    color: "#2c3e50"
                  }}
                >
                  Our Vision
                </h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To create a world where every child has access to quality education and the support they need to thrive. We envision communities where learning, growth, and empowerment are accessible to all, regardless of background or circumstance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-gray-50 to-red-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{
                background: "linear-gradient(135deg, #cb0100, #2c3e50)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Our Story
            </h2>
            <div className="w-24 h-1 mx-auto mb-6"
              style={{
                background: "linear-gradient(90deg, #cb0100, #2c3e50)"
              }}
            />
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed">
              <p className="text-xl mb-6">
                U&I Coimbatore was founded in 2014 with a simple yet powerful belief: <strong className="text-[#cb0100]">every child deserves a chance to thrive</strong>.
              </p>
              <p className="mb-6">
                What started as a small initiative with 25 children and 15 dedicated volunteers has grown into a transformative movement that has touched thousands of lives across Coimbatore and beyond. Our journey began in a single learning center, where passionate volunteers came together to provide foundational literacy skills and mentorship to underserved children.
              </p>
              <p className="mb-6">
                Over the past decade, we've expanded our reach, established multiple centers, and developed comprehensive programs that go beyond traditional education. We've built strong partnerships with local schools, NGOs, and community organizations, creating a robust support network that amplifies our impact.
              </p>
              <p className="mb-6">
                Today, U&I Coimbatore stands as a testament to what's possible when a community comes together with purpose and passion. We continue to evolve, innovate, and expand our programs to meet the changing needs of the children and communities we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{
                background: "linear-gradient(135deg, #cb0100, #2c3e50)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Compassion",
                description: "We approach every interaction with empathy, understanding, and genuine care for the well-being of every child and community member."
              },
              {
                icon: BookOpen,
                title: "Education",
                description: "We believe education is the foundation of empowerment and work tirelessly to make quality learning accessible to all."
              },
              {
                icon: Users,
                title: "Community",
                description: "We build strong, supportive communities where everyone can grow, learn, and thrive together."
              },
              {
                icon: Target,
                title: "Impact",
                description: "We measure our success by the positive, lasting change we create in the lives of children and their communities."
              },
              {
                icon: Award,
                title: "Excellence",
                description: "We strive for excellence in all our programs, continuously improving and innovating to deliver the best outcomes."
              },
              {
                icon: Sparkles,
                title: "Empowerment",
                description: "We empower children, volunteers, and communities to realize their full potential and create their own paths to success."
              }
            ].map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                style={{
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(248, 249, 250, 0.9))",
                  border: "1px solid rgba(203, 1, 0, 0.1)"
                }}
              >
                <div className="p-3 rounded-full w-fit mb-4"
                  style={{
                    background: "linear-gradient(135deg, #cb0100, #2c3e50)"
                  }}
                >
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{
                    color: "#2c3e50"
                  }}
                >
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics Section */}
      <section className="py-16 px-6"
        style={{
          background: "linear-gradient(135deg, #cb0100, #2c3e50)"
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-white"
            >
              Our Impact
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Transforming lives, one child at a time
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "1000+", label: "Students Empowered" },
              { number: "200+", label: "Dedicated Volunteers" },
              { number: "10+", label: "Learning Centers" },
              { number: "10", label: "Years of Service" }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl backdrop-blur-sm bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div
                  className="text-4xl md:text-5xl font-bold mb-2 text-white"
                >
                  {stat.number}
                </div>
                <div className="text-white/90 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-gray-50 to-red-50/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{
              background: "linear-gradient(135deg, #cb0100, #2c3e50)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            Join Us in Making a Difference
          </h2>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Whether you're interested in volunteering, supporting our programs, or learning more about our work, we'd love to connect with you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="px-8 py-4 rounded-full text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #cb0100, #a50100)",
                boxShadow: "0 4px 15px rgba(203, 1, 0, 0.4)"
              }}
              onMouseEnter={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = "linear-gradient(135deg, #a50100, #8b0000)";
                target.style.boxShadow = "0 6px 20px rgba(203, 1, 0, 0.6)";
              }}
              onMouseLeave={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = "linear-gradient(135deg, #cb0100, #a50100)";
                target.style.boxShadow = "0 4px 15px rgba(203, 1, 0, 0.4)";
              }}
            >
              Get Involved
            </button>
            <button
              className="px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 border-2"
              style={{
                background: "transparent",
                borderColor: "#2c3e50",
                color: "#2c3e50"
              }}
              onMouseEnter={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = "#2c3e50";
                target.style.color = "white";
              }}
              onMouseLeave={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.background = "transparent";
                target.style.color = "#2c3e50";
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}