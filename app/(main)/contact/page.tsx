"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, User, FileText, Instagram, Facebook, Linkedin, Youtube, AlertCircle } from "lucide-react";
import { contactInformation } from "@/app/data/contactData";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const socialIcons = [
  { key: "instagram", label: "Instagram", icon: Instagram },
  { key: "facebook", label: "Facebook", icon: Facebook },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
  { key: "youtube", label: "YouTube", icon: Youtube }
] as const;

// Validation rules
const VALIDATION_RULES = {
  name: {
    minLength: 2,
    maxLength: 100,
    pattern: /^[a-zA-Z\s'-]+$/,
    message: "Name must be 2-100 characters and contain only letters, spaces, hyphens, and apostrophes"
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address"
  },
  subject: {
    minLength: 5,
    maxLength: 200,
    message: "Subject must be between 5 and 200 characters"
  },
  message: {
    minLength: 10,
    maxLength: 2000,
    message: "Message must be between 10 and 2000 characters"
  }
};

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const { executeRecaptcha } = useGoogleReCaptcha()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Validate individual field
  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'name':
        if (!value.trim()) return "Name is required";
        if (value.length < VALIDATION_RULES.name.minLength) {
          return `Name must be at least ${VALIDATION_RULES.name.minLength} characters`;
        }
        if (value.length > VALIDATION_RULES.name.maxLength) {
          return `Name must not exceed ${VALIDATION_RULES.name.maxLength} characters`;
        }
        if (!VALIDATION_RULES.name.pattern.test(value)) {
          return VALIDATION_RULES.name.message;
        }
        break;

      case 'email':
        if (!value.trim()) return "Email is required";
        if (!VALIDATION_RULES.email.pattern.test(value)) {
          return VALIDATION_RULES.email.message;
        }
        break;

      case 'subject':
        if (!value.trim()) return "Subject is required";
        if (value.length < VALIDATION_RULES.subject.minLength) {
          return `Subject must be at least ${VALIDATION_RULES.subject.minLength} characters`;
        }
        if (value.length > VALIDATION_RULES.subject.maxLength) {
          return `Subject must not exceed ${VALIDATION_RULES.subject.maxLength} characters`;
        }
        break;

      case 'message':
        if (!value.trim()) return "Message is required";
        if (value.length < VALIDATION_RULES.message.minLength) {
          return `Message must be at least ${VALIDATION_RULES.message.minLength} characters`;
        }
        if (value.length > VALIDATION_RULES.message.maxLength) {
          return `Message must not exceed ${VALIDATION_RULES.message.maxLength} characters`;
        }
        break;
    }
    return undefined;
  };

  // Validate entire form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    (Object.keys(formData) as Array<keyof typeof formData>).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Real-time validation for touched fields
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }

    // Clear submit status when user starts typing again
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validate on blur
    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!executeRecaptcha) {
      console.error('reCAPTCHA not loaded');
      return;
    }

    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true
    });

    // Validate form
    if (!validateForm()) {
      setSubmitStatus('error');
      return;
    }

    setLoading(true);
    setSubmitStatus('idle');

    try {
      const token = await executeRecaptcha('contact_form');

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, recaptchaToken: token }),
      });

      const data = await response.json();

      if (response.ok) {
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        setTouched({});
        setSubmitStatus('success');

        // Auto-hide success message after 5 seconds
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        console.error('Error:', data.error);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setLoading(false);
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
          <div className="max-w-3xl mx-auto">
            {/* Contact Form */}
            <div className="w-full">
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

              {/* Success Message */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-900">Message Sent Successfully!</h4>
                      <p className="text-sm text-green-700 mt-1">Thank you for reaching out. We'll get back to you soon.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {submitStatus === 'error' && Object.keys(errors).length > 0 && (
                <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-900">Please fix the following errors:</h4>
                      <ul className="text-sm text-red-700 mt-1 list-disc list-inside">
                        {Object.values(errors).map((error, idx) => (
                          <li key={idx}>{error}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={loading}
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${errors.name && touched.name
                      ? 'border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                      : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100]'
                      }`}
                    placeholder="Enter your name"
                    aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                    aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                  />
                  {errors.name && touched.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.name.length}/{VALIDATION_RULES.name.maxLength}
                  </p>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={loading}
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${errors.email && touched.email
                      ? 'border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                      : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100]'
                      }`}
                    placeholder="your.email@example.com"
                    aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                    aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                  />
                  {errors.email && touched.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Subject Field */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    <FileText className="w-4 h-4 inline mr-2" />
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={loading}
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${errors.subject && touched.subject
                      ? 'border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                      : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100]'
                      }`}
                    placeholder="What's this about?"
                    aria-invalid={errors.subject && touched.subject ? 'true' : 'false'}
                    aria-describedby={errors.subject && touched.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && touched.subject && (
                    <p id="subject-error" className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.subject}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.subject.length}/{VALIDATION_RULES.subject.maxLength}
                  </p>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={loading}
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed ${errors.message && touched.message
                      ? 'border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                      : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#cb0100]'
                      }`}
                    placeholder="Tell us more about your inquiry..."
                    aria-invalid={errors.message && touched.message ? 'true' : 'false'}
                    aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
                  />
                  {errors.message && touched.message && (
                    <p id="message-error" className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.message}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.message.length}/{VALIDATION_RULES.message.maxLength}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  style={{
                    background: "linear-gradient(135deg, #cb0100, #a50100)",
                    boxShadow: "0 4px 15px rgba(203, 1, 0, 0.3)"
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      const target = e.target as HTMLButtonElement;
                      target.style.background = "linear-gradient(135deg, #a50100, #8b0000)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    const target = e.target as HTMLButtonElement;
                    target.style.background = "linear-gradient(135deg, #cb0100, #a50100)";
                  }}
                >
                  <Send className="w-5 h-5" />
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* Official Social Media */}
            <div className="mt-12">
              <div className="flex items-center justify-between">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="px-4 text-sm font-medium text-gray-500">Follow U&I</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>
              <div className="mt-6 flex items-center justify-center gap-4">
                {socialIcons.map(({ key, label, icon: Icon }) => {
                  const href = contactInformation.socials[key];
                  if (!href) return null;
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`U&I on ${label}`}
                      className="p-3 rounded-full border border-gray-200 transition-transform duration-300 hover:scale-110 hover:shadow-md hover:border-[#cb0100]"
                      style={{ background: "linear-gradient(135deg, rgba(203,1,0,0.05), rgba(44,62,80,0.05))" }}
                    >
                      <Icon className="w-5 h-5 text-[#cb0100]" strokeWidth={1.5} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}