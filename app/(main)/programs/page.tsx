"use client";

import { BookOpen, Target, Clock, Users, CheckCircle, GraduationCap } from "lucide-react";
import { levelsData } from "../../data/levelsData";
import { useState } from "react";
import GradientModal from "../../components/common/GradientModal";

export default function ProgramsPage() {
  const [selectedLevelId, setSelectedLevelId] = useState<number | null>(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "#27ae60";
      case "Intermediate":
        return "#f39c12";
      case "Advanced":
        return "#cb0100";
      default:
        return "#2c3e50";
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-red-50/30">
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
              Our Educational Programs
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Assessment-based learning levels designed to meet each child where they are and help them reach their full potential.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {levelsData.map((level) => (
              <div
                key={level.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
                style={{
                  border: "1px solid rgba(203, 1, 0, 0.1)"
                }}
                onClick={() => setSelectedLevelId(level.id)}
              >
                {/* Header with Icon */}
                <div
                  className="p-6 text-center"
                  style={{
                    background: level.bgGradient
                  }}
                >
                  <div className="text-6xl mb-4">{level.icon}</div>
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{
                      color: level.color
                    }}
                  >
                    {level.name}
                  </h3>
                  <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{level.childrenCount} Students</span>
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                      style={{
                        background: getDifficultyColor(level.difficulty)
                      }}
                    >
                      {level.difficulty}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {level.description}
                  </p>

                  {/* Duration */}
                  <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{level.duration}</span>
                  </div>

                  {/* Learning Objectives */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Learning Objectives
                    </h4>
                    <ul className="space-y-2">
                      {level.learningObjectives.slice(0, 3).map((objective, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: level.color }} />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Materials Count */}
                  <div className="p-4 rounded-lg"
                    style={{
                      background: "linear-gradient(135deg, rgba(203, 1, 0, 0.05), rgba(44, 62, 80, 0.05))"
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <BookOpen className="w-4 h-4" />
                        <span>Learning Materials</span>
                      </div>
                      <span className="font-bold" style={{ color: level.color }}>
                        {level.materials.length}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  {/* <button
                    className="w-full py-2.5 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${level.color}, ${level.color}dd)`,
                      boxShadow: `0 4px 15px ${level.color}40`
                    }}
                    onMouseEnter={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.opacity = "0.9";
                    }}
                    onMouseLeave={(e) => {
                      const target = e.target as HTMLButtonElement;
                      target.style.opacity = "1";
                    }}
                  >
                    Explore Program
                  </button> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for selected program */}
      {selectedLevelId !== null && (() => {
        const level = levelsData.find(l => l.id === selectedLevelId)!;
        return (
          <GradientModal
            isOpen={true}
            onClose={() => setSelectedLevelId(null)}
            headerBg={`linear-gradient(135deg, ${level.color}, ${level.color}dd)`}
            icon={level.icon}
            title={level.name}
            subtitle={`${level.childrenCount} children currently enrolled • ${level.duration}`}
            accentColor={level.color}
          >
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Overview</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{level.description}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Learning Objectives</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {level.learningObjectives.map((objective, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: level.color }} />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Materials</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {level.materials.map((m) => (
                  <div key={m.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4" />
                      <span
                        className="px-2 py-1 rounded text-xs font-medium text-white"
                        style={{ backgroundColor: level.color }}
                      >
                        {m.type}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-800 mb-1">{m.title}</div>
                    <div className="text-xs text-gray-600 mb-3">{m.description}</div>
                    <button
                      className="text-xs font-medium text-white px-3 py-1 rounded-md hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: level.color }}
                      onClick={() => window.open(m.downloadUrl, "_blank")}
                    >
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </GradientModal>
        );
      })()}

      {/* How It Works Section */}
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
              How Our Programs Work
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A structured approach to personalized learning
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Assessment",
                description: "Each child is assessed at the beginning of the academic year to determine their current skill level and learning needs."
              },
              {
                step: "2",
                title: "Placement",
                description: "Based on the assessment, children are placed in the appropriate level where they can learn effectively and build confidence."
              },
              {
                step: "3",
                title: "Year-Long Learning",
                description: "Children stay in their assigned level for the full academic year, allowing for deep, focused learning and skill development."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl"
                style={{
                  background: "linear-gradient(135deg, rgba(203, 1, 0, 0.05), rgba(44, 62, 80, 0.05))",
                  border: "1px solid rgba(203, 1, 0, 0.1)"
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4"
                  style={{
                    background: "linear-gradient(135deg, #cb0100, #2c3e50)"
                  }}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: "#2c3e50" }}>
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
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
            <GraduationCap className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Empowering Through Education
          </h2>
          <p className="text-white/90 text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            Our structured programs ensure that every child receives personalized attention and the right level of challenge to maximize their learning potential.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { number: "5", label: "Learning Levels" },
              { number: "239+", label: "Active Students" },
              { number: "20+", label: "Materials per Level" },
              { number: "100%", label: "Assessment-Based" }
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