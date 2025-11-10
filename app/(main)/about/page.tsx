"use client";

import { aboutData } from "@/app/data/aboutData";
import Link from "next/link";
import { contactInformation } from "@/app/data/contactData";


const missionVisionStyles = [
  {
    cardBackground: "linear-gradient(135deg, rgba(203, 1, 0, 0.05), rgba(203, 1, 0, 0.02))",
    border: "1px solid rgba(203, 1, 0, 0.1)",
    iconBackground: "linear-gradient(135deg, #cb0100, #a50100)",
    titleColor: "#cb0100"
  },
  {
    cardBackground: "linear-gradient(135deg, rgba(44, 62, 80, 0.05), rgba(44, 62, 80, 0.02))",
    border: "1px solid rgba(44, 62, 80, 0.1)",
    iconBackground: "linear-gradient(135deg, #2c3e50, #34495e)",
    titleColor: "#2c3e50"
  }
];

export default function AboutPage() {
  const applicationLink = contactInformation.applicationFormLink ?? '#';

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
              {aboutData.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              {aboutData.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {aboutData.missionVision.map((item, index) => {
              const styles = missionVisionStyles[index] ?? missionVisionStyles[missionVisionStyles.length - 1];
              return (
                <div
                  key={item.title}
                  className="relative p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    background: styles.cardBackground,
                    border: styles.border
                  }}
                >
                  <div className="flex items-center mb-6">
                    <div
                      className="p-3 rounded-full mr-4"
                      style={{
                        background: styles.iconBackground
                      }}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h2
                      className="text-3xl font-bold"
                      style={{
                        color: styles.titleColor
                      }}
                    >
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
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
              {aboutData.story.map((paragraph, index) => (
                <p key={index} className={`mb-6 ${index === 0 ? "text-xl" : ""}`}>
                  {typeof paragraph === "string" ? (
                    paragraph
                  ) : (
                    <>
                      {paragraph.preHighlight}
                      <strong className="text-[#cb0100]">{paragraph.highlight}</strong>
                      {paragraph.postHighlight}
                    </>
                  )}
                </p>
              ))}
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
            {aboutData.values.map((value, index) => (
              <div
                key={value.title}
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
            {aboutData.impactStats.map((stat) => (
              <div
                key={stat.label}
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
            {aboutData.callToAction.title}
          </h2>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            {aboutData.callToAction.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={applicationLink}
              target="_blank"
              rel="noopener noreferrer"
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
              {aboutData.callToAction.primaryButton}
            </Link>
            <Link
              href={"/contact"}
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
              {aboutData.callToAction.secondaryButton}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}