"use client";
import { useEffect, useState } from "react";
import { stories } from "../../../data/storiesData";
import { ChevronLeft, ChevronRight, Quote, Award, Star } from "lucide-react";

export default function FeatureSpotlight() {
  const [currentStory, setCurrentStory] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % stories.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const next = () =>
    setCurrentStory((prev) => (prev + 1) % stories.length);
  const prev = () =>
    setCurrentStory((prev) => (prev - 1 + stories.length) % stories.length);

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
            Spotlight Stories
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Celebrating the extraordinary in the ordinary
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="relative h-96 lg:h-auto">
              <img
                src={stories[currentStory].image}
                alt={stories[currentStory].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-5 h-5" />
                  <span className="text-sm font-medium">Featured Story</span>
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(stories[currentStory].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <Quote className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                      {stories[currentStory].name}
                    </h3>
                    <p className="text-red-600 font-semibold">
                      {stories[currentStory].role}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 text-lg italic mb-6">
                  "{stories[currentStory].quote}"
                </p>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Center</p>
                      <p className="font-semibold text-gray-800">
                        {stories[currentStory].center}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Duration</p>
                      <p className="font-semibold text-gray-800">
                        {stories[currentStory].duration}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Impact</p>
                    <p className="font-semibold text-gray-800">
                      {stories[currentStory].impact}
                    </p>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex space-x-2">
                    {stories.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentStory(i)}
                        className={`w-3 h-3 rounded-full ${
                          currentStory === i ? "bg-red-600" : "bg-gray-300"
                        }`}
                      ></button>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={prev}
                      className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
                    >
                      <ChevronLeft />
                    </button>
                    <button
                      onClick={next}
                      className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
                    >
                      <ChevronRight />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
