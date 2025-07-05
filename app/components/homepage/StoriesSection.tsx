"use client";

import { useState } from "react";
import TestimonialCarousel from "./stories/TestimonialCarousel";
import TimelineStories from "./stories/TimelineStories";

export default function StoriesSection() {
  const [activeDesign, setActiveDesign] = useState(1);

  const designs = [
    {
      id: 1,
      name: "Community Voices",
    },
    {
      id: 2,
      name: "Our Journey",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Tabs */}
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex gap-4 justify-center">
            {designs.map((design) => (
              <button
                key={design.id}
                onClick={() => setActiveDesign(design.id)}
                className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeDesign === design.id
                    ? "text-white shadow-lg"
                    : "text-gray-600 bg-gray-100 hover:bg-gray-200"
                }`}
                style={{
                  backgroundColor: activeDesign === design.id ? '#cb0100' : undefined,
                }}
              >
                {design.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white">
        {activeDesign === 1 && <TestimonialCarousel />}
        {activeDesign === 2 && <TimelineStories />}
      </div>
    </div>
  );
}