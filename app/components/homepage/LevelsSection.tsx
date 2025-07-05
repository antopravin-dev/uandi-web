"use client";

import { useState } from 'react';
import { levelsData, LevelData } from '../../data/levelsData';

export default function LevelsSection() {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const [selectedLevel, setSelectedLevel] = useState<LevelData | null>(null);

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Beginner':
                return '#27ae60';
            case 'Intermediate':
                return '#f39c12';
            case 'Advanced':
                return '#cb0100';
            default:
                return '#7f8c8d';
        }
    };

    const getDifficultyBadgeStyle = (difficulty: string) => ({
        backgroundColor: getDifficultyColor(difficulty),
        color: 'white',
        padding: '4px 10px',
        borderRadius: '16px',
        fontSize: '11px',
        fontWeight: '600',
        textTransform: 'uppercase' as const,
        letterSpacing: '0.5px'
    });

    const openLevelModal = (level: LevelData) => {
        setSelectedLevel(level);
    };

    const closeLevelModal = () => {
        setSelectedLevel(null);
    };

    const getMaterialIcon = (type: string) => {
        switch (type) {
            case 'Worksheet':
                return '📄';
            case 'Activity':
                return '🎯';
            case 'Assessment':
                return '📊';
            case 'Guide':
                return '📋';
            default:
                return '📁';
        }
    };

    return (
        <>
            <style jsx>{`
                .custom-scrollbar {
                    scrollbar-width: thin;
                    scrollbar-color: ${selectedLevel ? selectedLevel.color : '#cb0100'} rgba(248, 249, 250, 0.8);
                }
                
                .custom-scrollbar::-webkit-scrollbar {
                    width: 12px;
                }
                
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(248, 249, 250, 0.8);
                    border-radius: 20px;
                    margin: 10px 0;
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: linear-gradient(180deg, 
                        ${selectedLevel ? selectedLevel.color : '#cb0100'} 0%, 
                        ${selectedLevel ? selectedLevel.color + '99' : '#cb010099'} 30%, 
                        ${selectedLevel ? selectedLevel.color + '66' : '#cb010066'} 70%, 
                        ${selectedLevel ? selectedLevel.color + '33' : '#cb010033'} 100%);
                    border-radius: 20px;
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    box-shadow: 0 2px 8px ${selectedLevel ? selectedLevel.color + '33' : '#cb010033'};
                }
                
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: linear-gradient(180deg, 
                        ${selectedLevel ? selectedLevel.color : '#cb0100'} 0%, 
                        ${selectedLevel ? selectedLevel.color + 'cc' : '#cb0100cc'} 30%, 
                        ${selectedLevel ? selectedLevel.color + '99' : '#cb010099'} 70%, 
                        ${selectedLevel ? selectedLevel.color + '66' : '#cb010066'} 100%);
                    box-shadow: 0 4px 12px ${selectedLevel ? selectedLevel.color + '40' : '#cb010040'};
                }
                
                .fancy-card {
                    background: linear-gradient(135deg, 
                        rgba(255, 255, 255, 0.95) 0%, 
                        rgba(255, 255, 255, 0.9) 100%);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
                }
                
                .fancy-card:hover {
                    box-shadow: 0 20px 80px rgba(0, 0, 0, 0.12);
                }
                
                .card-accent {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    border-radius: 16px 16px 0 0;
                    opacity: 0.8;
                }
                
                .icon-container {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 24px;
                    margin-bottom: 16px;
                    background: rgba(255, 255, 255, 0.9);
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                    border: 2px solid rgba(255, 255, 255, 0.5);
                }
                
                .stats-item {
                    background: rgba(248, 249, 250, 0.8);
                    backdrop-filter: blur(5px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    border-radius: 12px;
                    padding: 12px;
                    text-align: center;
                    transition: all 0.3s ease;
                }
                
                .stats-item:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
                }
                
                .explore-btn {
                    position: absolute;
                    bottom: 20px;
                    left: 20px;
                    right: 20px;
                    opacity: 0;
                    transform: translateY(20px);
                    transition: all 0.4s ease;
                }
                
                .fancy-card:hover .explore-btn {
                    opacity: 1;
                    transform: translateY(5);
                }
                
                .badge-container {
                    position: absolute;
                    top: 16px;
                    right: 16px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    align-items: flex-end;
                }
                
                .student-count {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    border-radius: 20px;
                    padding: 4px 10px;
                    font-size: 11px;
                    font-weight: 600;
                    color: #64748b;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
                }
            `}</style>
            
            <div 
                className="py-16 px-4"
                style={{
                    background: 'linear-gradient(135deg, rgba(248, 249, 250, 1) 0%, rgba(203, 1, 0, 0.03) 100%)'
                }}
            >
                <div className="max-w-6xl mx-auto">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 
                            className="text-4xl font-bold mb-4 bg-clip-text text-transparent"
                            style={{
                                background: 'linear-gradient(135deg, #cb0100, #2c3e50)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            Assessment-Based Learning Levels
                        </h1>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                            Each child is assessed at the beginning of the year and placed in their appropriate level for focused, year-long learning
                        </p>
                        <div className="mt-4 flex justify-center">
                            <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-blue-900 rounded-full"></div>
                        </div>
                    </div>

                    {/* Grid Container */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {levelsData.map((level) => (
                            <div
                                key={level.id}
                                className="group relative fancy-card rounded-2xl transition-all duration-500 transform hover:-translate-y-3 cursor-pointer overflow-hidden"
                                style={{
                                    background: hoveredCard === level.id 
                                        ? `linear-gradient(135deg, ${level.color}08, rgba(255, 255, 255, 0.95))`
                                        : undefined,
                                    minHeight: '320px'
                                }}
                                onMouseEnter={() => setHoveredCard(level.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                                onClick={() => openLevelModal(level)}
                            >
                                {/* Color Accent Bar */}
                                <div 
                                    className="card-accent"
                                    style={{ backgroundColor: level.color }}
                                ></div>
                                
                                {/* Badge Container */}
                                <div className="badge-container">
                                    <span style={getDifficultyBadgeStyle(level.difficulty)}>
                                        {level.difficulty}
                                    </span>
                                    <div className="student-count">
                                        {level.childrenCount} Students
                                    </div>
                                </div>
                                
                                {/* Content Section */}
                                <div className="p-6 pt-16">
                                    {/* Icon */}
                                    <div 
                                        className="icon-container group-hover:scale-110 transition-transform duration-300"
                                        style={{
                                            background: hoveredCard === level.id 
                                                ? `linear-gradient(135deg, ${level.color}15, rgba(255, 255, 255, 0.95))`
                                                : undefined,
                                            borderColor: hoveredCard === level.id ? level.color + '20' : 'rgba(255, 255, 255, 0.5)'
                                        }}
                                    >
                                        {level.icon}
                                    </div>
                                    
                                    {/* Title */}
                                    <div className="mb-4">
                                        <h3 
                                            className="text-xl font-bold transition-colors duration-300 mb-2"
                                            style={{
                                                color: hoveredCard === level.id ? level.color : '#2c3e50'
                                            }}
                                        >
                                            {level.name}
                                        </h3>
                                        <div 
                                            className="h-1 rounded-full transition-all duration-300"
                                            style={{
                                                backgroundColor: level.color,
                                                width: hoveredCard === level.id ? '100%' : '40px'
                                            }}
                                        ></div>
                                    </div>
                                    
                                    {/* Description */}
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                                        {level.description}
                                    </p>
                                    
                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-2 gap-3 mb-6">
                                        <div className="stats-item">
                                            <div className="text-xs text-gray-500 mb-1">Duration</div>
                                            <div className="text-xs font-semibold text-gray-800">Full Year</div>
                                        </div>
                                        <div className="stats-item">
                                            <div className="text-xs text-gray-500 mb-1">Resources</div>
                                            <div className="text-xs font-semibold text-gray-800">{level.materials.length} Materials</div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Action Button */}
                                <button 
                                    className="explore-btn py-3 px-4 rounded-xl text-sm font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg"
                                    style={{
                                        background: `linear-gradient(135deg, ${level.color}, ${level.color}dd)`,
                                        boxShadow: `0 4px 20px ${level.color}30`
                                    }}
                                >
                                    Explore Materials
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Modal Popup */}
                {selectedLevel && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
                            {/* Modal Header */}
                            <div 
                                className="p-6 text-white sticky top-0 z-10"
                                style={{
                                    background: `linear-gradient(135deg, ${selectedLevel.color}, ${selectedLevel.color}dd)`
                                }}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="text-3xl">{selectedLevel.icon}</div>
                                        <div>
                                            <h2 className="text-2xl font-bold">{selectedLevel.name}</h2>
                                            <p className="text-white/90 text-sm">{selectedLevel.childrenCount} children currently enrolled</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={closeLevelModal}
                                        className="text-white hover:text-gray-200 text-2xl font-bold w-8 h-8 flex items-center justify-center"
                                    >
                                        ×
                                    </button>
                                </div>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6 space-y-6">
                                {/* Assessment Criteria */}
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-3">Assessment Criteria</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {selectedLevel.assessmentCriteria.map((criteria, index) => (
                                            <div key={index} className="flex items-center text-gray-600">
                                                <div 
                                                    className="w-2 h-2 rounded-full mr-3 flex-shrink-0"
                                                    style={{ backgroundColor: selectedLevel.color }}
                                                ></div>
                                                <span className="text-sm">{criteria}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Learning Objectives */}
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-3">Learning Objectives</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {selectedLevel.learningObjectives.map((objective, index) => (
                                            <div key={index} className="flex items-center text-gray-600">
                                                <div 
                                                    className="w-2 h-2 rounded-full mr-3 flex-shrink-0"
                                                    style={{ backgroundColor: selectedLevel.color }}
                                                ></div>
                                                <span className="text-sm">{objective}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Learning Materials */}
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">Learning Materials & Resources</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {selectedLevel.materials.map((material) => (
                                            <div 
                                                key={material.id}
                                                className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow duration-300"
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <span className="text-lg">{getMaterialIcon(material.type)}</span>
                                                            <span 
                                                                className="px-2 py-1 rounded text-xs font-medium text-white"
                                                                style={{ backgroundColor: selectedLevel.color }}
                                                            >
                                                                {material.type}
                                                            </span>
                                                        </div>
                                                        <h4 className="font-medium text-gray-800 mb-1 text-sm">{material.title}</h4>
                                                        <p className="text-xs text-gray-600 mb-3">{material.description}</p>
                                                        <button 
                                                            className="text-xs font-medium text-white px-3 py-1 rounded-md hover:opacity-90 transition-opacity"
                                                            style={{ backgroundColor: selectedLevel.color }}
                                                            onClick={() => window.open(material.downloadUrl, '_blank')}
                                                        >
                                                            Download
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Teacher Actions */}
                                <div className="bg-gray-50 rounded-lg p-6 text-center">
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">For Teachers</h3>
                                    <p className="text-gray-600 mb-4 text-sm">Access all materials and track student progress for this level</p>
                                    <div className="flex gap-4 justify-center flex-wrap">
                                        <button 
                                            className="px-4 py-2 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
                                            style={{ backgroundColor: selectedLevel.color }}
                                        >
                                            Download All Materials
                                        </button>
                                        <button 
                                            className="px-4 py-2 border-2 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
                                            style={{ 
                                                borderColor: selectedLevel.color,
                                                color: selectedLevel.color
                                            }}
                                        >
                                            View Progress Tracker
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}