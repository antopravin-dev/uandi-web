"use client";
import { stories } from "../../../data/storiesData";
import { BookOpen, Users, Star } from "lucide-react";

export default function StoryGrid() {
  return (
    <div className="py-16 px-4 bg-gradient-to-br from-gray-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-5xl font-bold mb-4 bg-clip-text text-transparent"
            style={{
              background: "linear-gradient(135deg, #cb0100, #2c3e50)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Voices of Change
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Every story matters, every voice counts
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div
              key={story.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                  {story.type === "teacher" ? (
                    <BookOpen className="w-4 h-4 text-red-600" />
                  ) : (
                    <Users className="w-4 h-4 text-blue-600" />
                  )}
                </div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center space-x-1">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{story.name}</h3>
                <p className="text-red-600 font-semibold text-sm">{story.role}</p>
                <p className="text-gray-600 text-xs">{story.center}</p>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 mt-2 italic line-clamp-3">
                  "{story.quote}"
                </p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{story.duration}</span>
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full">
                    {story.type === "teacher" ? "Educator" : "Student"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
