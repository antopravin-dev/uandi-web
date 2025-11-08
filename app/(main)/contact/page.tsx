"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, User, FileText } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
    alert("Thank you for your message! We'll get back to you soon.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              We'd love to hear from you. Whether you want to volunteer, partner with us, or simply learn more, reach out and let's connect.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2
                  className="text-3xl font-bold mb-2"
                  style={{
                    color: "#2c3e50"
                  }}
                >
                  Send Us a Message
                </h2>
                <div className="w-24 h-1"
                  style={{
                    background: "linear-gradient(90deg, #cb0100, #2c3e50)"
                  }}
                />
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100] transition-all duration-300"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100] transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    <FileText className="w-4 h-4 inline mr-2" />
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100] transition-all duration-300"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100] transition-all duration-300 resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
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
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div className="mb-8">
                <h2
                  className="text-3xl font-bold mb-2"
                  style={{
                    color: "#2c3e50"
                  }}
                >
                  Contact Information
                </h2>
                <div className="w-24 h-1"
                  style={{
                    background: "linear-gradient(90deg, #cb0100, #2c3e50)"
                  }}
                />
              </div>
              <div className="space-y-6">
                <div className="p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, rgba(203, 1, 0, 0.05), rgba(203, 1, 0, 0.02))",
                    border: "1px solid rgba(203, 1, 0, 0.1)"
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full"
                      style={{
                        background: "linear-gradient(135deg, #cb0100, #a50100)"
                      }}
                    >
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ color: "#2c3e50" }}>
                        Email
                      </h3>
                      <p className="text-gray-600">info@uandicoimbatore.org</p>
                      <p className="text-gray-600">contact@uandicoimbatore.org</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, rgba(44, 62, 80, 0.05), rgba(44, 62, 80, 0.02))",
                    border: "1px solid rgba(44, 62, 80, 0.1)"
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full"
                      style={{
                        background: "linear-gradient(135deg, #2c3e50, #34495e)"
                      }}
                    >
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ color: "#2c3e50" }}>
                        Phone
                      </h3>
                      <p className="text-gray-600">+91 98765 43210</p>
                      <p className="text-gray-600">+91 98765 43211</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, rgba(203, 1, 0, 0.05), rgba(44, 62, 80, 0.02))",
                    border: "1px solid rgba(203, 1, 0, 0.1)"
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full"
                      style={{
                        background: "linear-gradient(135deg, #cb0100, #2c3e50)"
                      }}
                    >
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ color: "#2c3e50" }}>
                        Address
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        U&I Coimbatore Trust<br />
                        Coimbatore, Tamil Nadu<br />
                        India - 641001
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, rgba(44, 62, 80, 0.05), rgba(44, 62, 80, 0.02))",
                    border: "1px solid rgba(44, 62, 80, 0.1)"
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full"
                      style={{
                        background: "linear-gradient(135deg, #2c3e50, #34495e)"
                      }}
                    >
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ color: "#2c3e50" }}>
                        Office Hours
                      </h3>
                      <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-gray-600">Saturday: 9:00 AM - 1:00 PM</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8 p-6 rounded-xl"
                style={{
                  background: "linear-gradient(135deg, rgba(203, 1, 0, 0.05), rgba(44, 62, 80, 0.05))",
                  border: "1px solid rgba(203, 1, 0, 0.1)"
                }}
              >
                <h3 className="font-bold text-lg mb-4" style={{ color: "#2c3e50" }}>
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {["Facebook", "Instagram", "Twitter", "LinkedIn"].map((social) => (
                    <button
                      key={social}
                      className="px-4 py-2 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg, #cb0100, #2c3e50)"
                      }}
                    >
                      {social}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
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
              Find Us
            </h2>
            <p className="text-gray-600 text-lg">
              Visit us at our office in Coimbatore
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl h-96"
            style={{
              border: "1px solid rgba(203, 1, 0, 0.1)"
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.5!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAxJzAwLjUiTiA3NsKwNTcnMjAuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}