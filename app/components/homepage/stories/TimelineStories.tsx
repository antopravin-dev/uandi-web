"use client";
import { roadmapData } from "../../../data/roadmapData";
import { Flag, Star } from "lucide-react";

export default function TimelineStories() {
  return (
    <div className="py-16 px-4 bg-gradient-to-br from-gray-50 to-red-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-5xl font-bold mb-4 bg-clip-text text-transparent"
            style={{
              background: "linear-gradient(135deg, #cb0100, #2c3e50)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            U&I Coimbatore Roadmap
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            10 years of transformation, one milestone at a time
          </p>
        </div>
        <div className="relative">
          {/* center timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-600 to-blue-600 rounded-full"></div>

          <div className="space-y-12 relative z-10">
            {roadmapData.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`flex items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="w-full lg:w-5/12">
                  <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transform hover:-translate-y-1 transition">
                    <div className="flex items-start space-x-4">
                      <img
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-16 h-16 rounded-full object-cover border-2 border-red-600"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold">{milestone.title}</h3>
                        <p className="text-sm text-gray-600">{milestone.year}</p>
                        <p className="text-gray-700 mt-2">{milestone.description}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {milestone.highlights.map((h, i) => (
                            <span
                              key={i}
                              className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 text-xs text-gray-500 italic">
                          {milestone.impact}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* milestone indicator in center */}
                <div className="w-2/12 flex justify-center relative">
                  <div
                    className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-20 border-4 border-red-600"
                  >
                    <Flag className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                {/* milestone details on right/left */}
                <div className="w-full lg:w-5/12">
                  <div
                    className={`p-4 rounded-lg ${
                      index % 2 === 0 ? "bg-red-50 text-red-800" : "bg-blue-50 text-blue-800"
                    }`}
                  >
                    <h4 className="font-semibold mb-2">Impact Summary</h4>
                    <p className="text-sm">{milestone.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
