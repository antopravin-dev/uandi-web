"use client";
import { useEffect, useState } from "react";
import { Quote, BookOpen, GraduationCap, Star, Heart, MessageCircle, Award, Clock, Users, X } from "lucide-react";
import { stories, Story } from "../../../data/storiesData";

export default function MasonryTestimonials() {
  const [filter, setFilter] = useState('leader');
  const [visibleStories, setVisibleStories] = useState(stories.filter(story => story.type === 'leader'));
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    { key: 'leader', label: 'Leaders', icon: Users },
    { key: 'teacher', label: 'Teachers', icon: BookOpen },
    { key: 'student', label: 'Students', icon: GraduationCap }
  ];

  useEffect(() => {
    setVisibleStories(stories.filter(story => story.type === filter));
  }, [filter]);

  const getCardHeight = (index: number) => {
    const heights = [280, 320, 260, 300, 340, 280, 320, 300];
    return heights[index % heights.length];
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'leader': return '#8b5cf6';
      case 'teacher': return '#cb0100';
      case 'student': return '#27ae60';
      default: return '#cb0100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'leader': return Users;
      case 'teacher': return BookOpen;
      case 'student': return GraduationCap;
      default: return BookOpen;
    }
  };

  const openModal = (story: Story) => {
    setSelectedStory(story);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStory(null);
  };

  const truncateQuote = (quote: string, maxLength: number = 80) => {
    if (quote.length <= maxLength) return quote;
    return quote.substring(0, maxLength) + '...';
  };

  return (
    <div className="py-20 px-4" style={{ background: 'linear-gradient(135deg, #cb0100 0%, #2c3e50 100%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold mb-6 text-white">
            Stories That{' '}
            <span style={{ color: '#ff1a1a' }}>Inspire</span>
          </h2>
          <p className="text-xl lg:text-2xl max-w-3xl mx-auto mb-8 text-white/90 leading-relaxed">
            Real voices, real impact - hear from the hearts we've touched at U&I centers
          </p>
          <div className="flex justify-center mb-10">
            <div className="w-32 h-1 rounded-full bg-white/40"></div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.key}
                  onClick={() => setFilter(category.key)}
                  className={`px-8 py-4 rounded-full font-semibold transition-all duration-300 border-2 min-w-[140px] flex items-center justify-center gap-3 ${
                    filter === category.key
                      ? 'text-white shadow-xl transform scale-105'
                      : 'text-white hover:transform hover:scale-105 shadow-lg hover:shadow-xl'
                  }`}
                  style={{
                    background: filter === category.key 
                      ? 'linear-gradient(135deg, #ff1a1a 0%, #cb0100 100%)'
                      : 'rgba(255, 255, 255, 0.1)',
                    borderColor: filter === category.key ? '#ff1a1a' : 'rgba(255, 255, 255, 0.3)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <IconComponent className="w-5 h-5" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pinterest-style Masonry Grid */}
        <div 
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6"
          style={{
            columnFill: 'balance'
          }}
        >
          {visibleStories.map((story, index) => {
            const cardHeight = getCardHeight(index);
            const TypeIcon = getTypeIcon(story.type);
            
            return (
              <div
                key={story.id}
                className={`break-inside-avoid mb-6 group cursor-pointer transform transition-all duration-300 hover:scale-[1.02] ${
                  hoveredCard === story.id ? 'z-10' : ''
                }`}
                onMouseEnter={() => setHoveredCard(story.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => openModal(story)}
              >
                <div 
                  className="bg-white rounded-3xl shadow-2xl overflow-hidden relative group-hover:shadow-3xl transition-all duration-300 w-full"
                  style={{ height: `${cardHeight}px` }}
                >
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0">
                    <img 
                      src={story.image} 
                      alt={story.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20"></div>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    {/* Top Section */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                        <TypeIcon className="w-5 h-5" style={{ color: getTypeColor(story.type) }} />
                        <span className="text-sm font-semibold" style={{ color: '#2c3e50' }}>
                          {story.type.charAt(0).toUpperCase() + story.type.slice(1)}
                        </span>
                      </div>
                    </div>

                    {/* Main Content - Simplified */}
                    <div className="text-white flex-1 flex flex-col justify-center">
                      <Quote className="w-8 h-8 mb-4 opacity-90" style={{ color: '#ff1a1a' }} />
                      <p className="italic text-sm leading-relaxed font-medium text-white/95 mb-4">
                        "{truncateQuote(story.quote)}"
                      </p>
                      <div className="text-xs text-white/70 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 self-start">
                        Click to read more
                      </div>
                    </div>

                    {/* Bottom Section - Simplified */}
                    <div className="border-t border-white/30 pt-4">
                      <h3 className="text-lg font-bold text-white mb-1">{story.name}</h3>
                      <p className="font-semibold text-sm mb-1" style={{ color: '#ff1a1a' }}>{story.role}</p>
                      <p className="text-xs text-white/80 font-medium">{story.center}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal */}
        {isModalOpen && selectedStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="relative">
                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="absolute top-6 right-6 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors duration-200"
                >
                  <X className="w-6 h-6" style={{ color: '#2c3e50' }} />
                </button>

                {/* Modal Header with Image */}
                <div className="relative h-80 overflow-hidden rounded-t-3xl">
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Type Badge */}
                  <div className="absolute top-6 left-6">
                    <div className="flex items-center space-x-3 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                      {(() => {
                        const TypeIcon = getTypeIcon(selectedStory.type);
                        return <TypeIcon className="w-5 h-5" style={{ color: getTypeColor(selectedStory.type) }} />;
                      })()}
                      <span className="text-sm font-semibold" style={{ color: '#2c3e50' }}>
                        {selectedStory.type.charAt(0).toUpperCase() + selectedStory.type.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-8">
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold mb-2" style={{ color: '#2c3e50' }}>
                      {selectedStory.name}
                    </h2>
                    <p className="text-xl font-semibold mb-1" style={{ color: '#cb0100' }}>
                      {selectedStory.role}
                    </p>
                    <p className="text-lg" style={{ color: '#7f8c8d' }}>
                      {selectedStory.center}
                    </p>
                  </div>

                  {/* Quote */}
                  <div className="mb-8">
                    <Quote className="w-10 h-10 mb-4" style={{ color: '#ff1a1a' }} />
                    <p className="text-lg italic leading-relaxed font-medium" style={{ color: '#2c3e50' }}>
                      "{selectedStory.quote}"
                    </p>
                  </div>

                  {/* Impact and Duration */}
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-6">
                      <div className="flex items-start space-x-3">
                        <Award className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: '#27ae60' }} />
                        <div>
                          <h4 className="font-semibold text-lg mb-2" style={{ color: '#2c3e50' }}>
                            Impact
                          </h4>
                          <p className="text-base leading-relaxed" style={{ color: '#27ae60' }}>
                            {selectedStory.impact}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6">
                      <div className="flex items-start space-x-3">
                        <Clock className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: '#3498db' }} />
                        <div>
                          <h4 className="font-semibold text-lg mb-2" style={{ color: '#2c3e50' }}>
                            Duration
                          </h4>
                          <p className="text-base" style={{ color: '#3498db' }}>
                            {selectedStory.duration}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="text-center">
                    <div className="flex justify-center items-center space-x-2 mb-2">
                      {[...Array(selectedStory.rating)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 fill-current" style={{ color: '#f39c12' }} />
                      ))}
                    </div>
                    <p className="text-sm" style={{ color: '#7f8c8d' }}>
                      {selectedStory.rating}/5 Impact Rating
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}