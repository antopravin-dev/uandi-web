// levelsData.ts
export interface LearningMaterial {
    id: number;
    title: string;
    type: 'Worksheet' | 'Activity' | 'Assessment' | 'Guide';
    description: string;
    downloadUrl: string;
}

export interface LevelData {
    id: number;
    name: string;
    image: string;
    description: string;
    assessmentCriteria: string[];
    learningObjectives: string[];
    duration: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    icon: string;
    color: string;
    bgGradient: string;
    childrenCount: number;
    materials: LearningMaterial[];
}

export const levelsData: LevelData[] = [
    {
        id: 1,
        name: "Letter Level",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop&crop=center",
        description: "Children placed at this level through assessment will focus on letter recognition, phonics, and basic reading foundations throughout the year",
        assessmentCriteria: ["Cannot identify letters", "Limited phonetic awareness", "No reading experience", "Age 4-6 years"],
        learningObjectives: ["Master all 26 letters", "Learn letter sounds", "Basic phonics rules", "Simple word recognition"],
        duration: "Full Academic Year",
        difficulty: "Beginner",
        icon: "🔤",
        color: "#cb0100",
        bgGradient: "linear-gradient(135deg, rgba(203, 1, 0, 0.1) 0%, rgba(255, 26, 26, 0.05) 100%)",
        childrenCount: 45,
        materials: [
            { id: 1, title: "Letter Recognition Worksheets", type: "Worksheet", description: "A-Z letter tracing and identification", downloadUrl: "/materials/letter-worksheets.pdf" },
            { id: 2, title: "Phonics Sound Cards", type: "Activity", description: "Interactive sound matching games", downloadUrl: "/materials/phonics-cards.pdf" },
            { id: 3, title: "Monthly Assessment Tool", type: "Assessment", description: "Track letter learning progress", downloadUrl: "/materials/letter-assessment.pdf" },
            { id: 4, title: "Teacher Guide - Letter Level", type: "Guide", description: "Complete teaching methodology", downloadUrl: "/materials/letter-guide.pdf" }
        ]
    },
    {
        id: 2,
        name: "Word Level",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&crop=center",
        description: "Children who can identify letters but struggle with word formation are placed here to build vocabulary and spelling skills",
        assessmentCriteria: ["Knows basic letters", "Can form simple words", "Limited vocabulary", "Age 5-7 years"],
        learningObjectives: ["Build 200+ word vocabulary", "Master spelling patterns", "Word formation rules", "Basic sight words"],
        duration: "Full Academic Year",
        difficulty: "Beginner",
        icon: "📝",
        color: "#27ae60",
        bgGradient: "linear-gradient(135deg, rgba(39, 174, 96, 0.1) 0%, rgba(39, 174, 96, 0.05) 100%)",
        childrenCount: 62,
        materials: [
            { id: 5, title: "Vocabulary Building Exercises", type: "Worksheet", description: "Daily word practice sheets", downloadUrl: "/materials/vocab-worksheets.pdf" },
            { id: 6, title: "Word Formation Games", type: "Activity", description: "Interactive spelling activities", downloadUrl: "/materials/word-games.pdf" },
            { id: 7, title: "Word Level Assessment", type: "Assessment", description: "Quarterly vocabulary tests", downloadUrl: "/materials/word-assessment.pdf" },
            { id: 8, title: "Teacher Guide - Word Level", type: "Guide", description: "Vocabulary teaching strategies", downloadUrl: "/materials/word-guide.pdf" }
        ]
    },
    {
        id: 3,
        name: "Sentence Level",
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop&crop=center",
        description: "Children comfortable with words but needing help with sentence structure and basic grammar concepts",
        assessmentCriteria: ["Good vocabulary base", "Struggles with sentences", "Basic grammar gaps", "Age 6-8 years"],
        learningObjectives: ["Form complete sentences", "Basic grammar rules", "Punctuation usage", "Simple paragraph writing"],
        duration: "Full Academic Year",
        difficulty: "Intermediate",
        icon: "📖",
        color: "#3498db",
        bgGradient: "linear-gradient(135deg, rgba(52, 152, 219, 0.1) 0%, rgba(52, 152, 219, 0.05) 100%)",
        childrenCount: 58,
        materials: [
            { id: 9, title: "Grammar Fundamentals", type: "Worksheet", description: "Sentence structure exercises", downloadUrl: "/materials/grammar-worksheets.pdf" },
            { id: 10, title: "Sentence Building Activities", type: "Activity", description: "Interactive grammar games", downloadUrl: "/materials/sentence-activities.pdf" },
            { id: 11, title: "Grammar Assessment Tools", type: "Assessment", description: "Monthly progress evaluation", downloadUrl: "/materials/grammar-assessment.pdf" },
            { id: 12, title: "Teacher Guide - Sentence Level", type: "Guide", description: "Grammar teaching methods", downloadUrl: "/materials/sentence-guide.pdf" }
        ]
    },
    {
        id: 4,
        name: "Stories Level",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center",
        description: "Children who can form sentences but need development in reading comprehension and creative expression",
        assessmentCriteria: ["Can write sentences", "Good basic grammar", "Needs comprehension work", "Age 7-9 years"],
        learningObjectives: ["Reading comprehension", "Story analysis skills", "Creative writing", "Critical thinking"],
        duration: "Full Academic Year",
        difficulty: "Intermediate",
        icon: "📚",
        color: "#f39c12",
        bgGradient: "linear-gradient(135deg, rgba(243, 156, 18, 0.1) 0%, rgba(243, 156, 18, 0.05) 100%)",
        childrenCount: 41,
        materials: [
            { id: 13, title: "Reading Comprehension Passages", type: "Worksheet", description: "Age-appropriate stories with questions", downloadUrl: "/materials/stories-worksheets.pdf" },
            { id: 14, title: "Creative Writing Prompts", type: "Activity", description: "Story creation exercises", downloadUrl: "/materials/creative-activities.pdf" },
            { id: 15, title: "Comprehension Assessment", type: "Assessment", description: "Reading skill evaluation", downloadUrl: "/materials/stories-assessment.pdf" },
            { id: 16, title: "Teacher Guide - Stories Level", type: "Guide", description: "Reading instruction methods", downloadUrl: "/materials/stories-guide.pdf" }
        ]
    },
    {
        id: 5,
        name: "Advanced English Level",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop&crop=center",
        description: "Children with strong foundational skills ready for advanced grammar, literature, and communication development",
        assessmentCriteria: ["Strong reading skills", "Good comprehension", "Ready for advanced concepts", "Age 8+ years"],
        learningObjectives: ["Advanced grammar mastery", "Literature appreciation", "Essay writing", "Public speaking"],
        duration: "Full Academic Year",
        difficulty: "Advanced",
        icon: "🎓",
        color: "#2c3e50",
        bgGradient: "linear-gradient(135deg, rgba(44, 62, 80, 0.1) 0%, rgba(44, 62, 80, 0.05) 100%)",
        childrenCount: 33,
        materials: [
            { id: 17, title: "Advanced Grammar Workbook", type: "Worksheet", description: "Complex grammar concepts", downloadUrl: "/materials/advanced-worksheets.pdf" },
            { id: 18, title: "Literature Study Materials", type: "Activity", description: "Story analysis and discussion", downloadUrl: "/materials/literature-activities.pdf" },
            { id: 19, title: "Advanced Skills Assessment", type: "Assessment", description: "Comprehensive evaluation", downloadUrl: "/materials/advanced-assessment.pdf" },
            { id: 20, title: "Teacher Guide - Advanced Level", type: "Guide", description: "Advanced teaching strategies", downloadUrl: "/materials/advanced-guide.pdf" }
        ]
    }
];