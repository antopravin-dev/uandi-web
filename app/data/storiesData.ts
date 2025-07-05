// Updated Story interface
export interface Story {
    id: number;
    type: "leader" | "teacher" | "student";
    name: string;
    role: string;
    center: string;
    image: string;
    quote: string;
    impact: string;
    duration: string;
    rating: number;
  }
  
  // Updated stories data with three categories
  export const stories: Story[] = [
    // Leaders
    {
      id: 1,
      type: "leader",
      name: "Dr. Rajesh Menon",
      role: "Center Director",
      center: "U&I Leadership Team",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop&crop=face",
      quote: "Leading this organization means witnessing daily miracles. Every child who walks through our doors leaves with hope, and that's what drives our mission forward.",
      impact: "Established 15 new centers across India",
      duration: "8 years with U&I",
      rating: 5
    },
    {
      id: 2,
      type: "leader",
      name: "Anita Desai",
      role: "Program Coordinator",
      center: "Regional Office Mumbai",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
      quote: "Coordination isn't just about managing programs; it's about weaving dreams together. When teachers, students, and volunteers align, magic happens.",
      impact: "Coordinated training for 200+ volunteers",
      duration: "6 years with U&I",
      rating: 5
    },
    {
      id: 3,
      type: "leader",
      name: "Vikram Singh",
      role: "Community Outreach Head",
      center: "Delhi Operations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      quote: "Building bridges between communities and education is my passion. Every partnership we forge opens doors for countless children.",
      impact: "Built partnerships with 50+ schools",
      duration: "5 years with U&I",
      rating: 5
    },
    
    // Teachers
    {
      id: 4,
      type: "teacher",
      name: "Priya Sharma",
      role: "Mathematics Teacher",
      center: "Mount Carmel 1",
      image: "https://images.unsplash.com/photo-1494790108755-2616c6d12c7c?w=400&h=400&fit=crop&crop=face",
      quote: "Seeing children who once struggled with numbers now solving complex problems fills my heart with immense joy. Every breakthrough is a victory we celebrate together.",
      impact: "Improved math scores by 85% in her class",
      duration: "3 years with U&I",
      rating: 5
    },
    {
      id: 5,
      type: "teacher",
      name: "Sarah Johnson",
      role: "English & Arts Teacher",
      center: "Mariyalaya",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      quote: "Art and language open doors to self-expression. When I see quiet children find their voice through creativity, I know we're making a real difference.",
      impact: "Started creative writing program",
      duration: "2 years with U&I",
      rating: 5
    },
    {
      id: 6,
      type: "teacher",
      name: "Raj Krishnan",
      role: "Science Teacher",
      center: "Mount Carmel 2",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      quote: "Science is about curiosity and discovery. When children ask 'why' and 'how', I know we're nurturing the next generation of innovators.",
      impact: "Built science lab from scratch",
      duration: "4 years with U&I",
      rating: 5
    },
    
    // Students
    {
      id: 7,
      type: "student",
      name: "Arjun Kumar",
      role: "Class 10 Student",
      center: "Don Bosco",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      quote: "U&I didn't just give me education, they gave me dreams. Now I'm preparing for engineering entrance exams and believe I can achieve anything.",
      impact: "Scholarship recipient for higher studies",
      duration: "5 years at center",
      rating: 5
    },
    {
      id: 8,
      type: "student",
      name: "Meera Patel",
      role: "Class 8 Student",
      center: "Open Hands",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
      quote: "I used to be afraid of speaking in class. Now I'm the head of our debate team and dream of becoming a lawyer to help others like me.",
      impact: "Won inter-school debate competition",
      duration: "4 years at center",
      rating: 5
    },
    {
      id: 9,
      type: "student",
      name: "Aisha Khan",
      role: "Class 12 Student",
      center: "Sunrise Center",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
      quote: "From struggling with basic reading to topping my class - U&I transformed my life. Now I'm heading to university with a full scholarship.",
      impact: "Class topper and university scholarship",
      duration: "6 years at center",
      rating: 5
    },
    {
      id: 10,
      type: "student",
      name: "Rohan Gupta",
      role: "Class 9 Student",
      center: "Hope Foundation",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      quote: "The coding classes at U&I opened up a whole new world for me. I've already built my first app and dream of becoming a software engineer.",
      impact: "Developed first mobile application",
      duration: "3 years at center",
      rating: 5
    }
  ];