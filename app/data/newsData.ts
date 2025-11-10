export interface newsItem {
  id: number,
  title: string,
  excerpt: string | null,
  date: string | null,
  author: string | null,
  category: string,
  image: string | undefined,
  featured: boolean
}

export const newsItems: newsItem[] = [
  {
    id: 1,
    title: "U&I Coimbatore Celebrates 10 Years of Impact",
    excerpt: "This year marks a decade of transforming lives through education. We're proud to share the incredible journey and milestones we've achieved together.",
    date: "March 15, 2024",
    author: "U&I Team",
    category: "Announcement",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=400&fit=crop&crop=center",
    featured: true
  },
  {
    id: 2,
    title: "New Learning Center Opens in Coimbatore",
    excerpt: "We're excited to announce the opening of our newest learning center, expanding our reach to serve more children in need of quality education.",
    date: "February 28, 2024",
    author: "U&I Team",
    category: "News",
    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&h=400&fit=crop&crop=center",
    featured: false
  },
  {
    id: 3,
    title: "Volunteer Appreciation Day 2024",
    excerpt: "A heartfelt thank you to all our dedicated volunteers who make our mission possible. Your commitment and passion inspire us every day.",
    date: "February 10, 2024",
    author: "U&I Team",
    category: "Event",
    image: "https://images.unsplash.com/photo-1600792170156-7fdc12ed6733?w=800&h=400&fit=crop&crop=center",
    featured: false
  },
  {
    id: 4,
    title: "Student Success Stories: From Letters to Literature",
    excerpt: "Meet some of our amazing students who have progressed through our learning levels and are now thriving in their educational journey.",
    date: "January 22, 2024",
    author: "U&I Team",
    category: "Success Story",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop&crop=center",
    featured: false
  },
  {
    id: 5,
    title: "Annual Assessment Results Show Remarkable Progress",
    excerpt: "This year's assessment results demonstrate the effectiveness of our personalized learning approach, with 85% of students showing significant improvement.",
    date: "January 5, 2024",
    author: "U&I Team",
    category: "Achievement",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=400&fit=crop&crop=center",
    featured: false
  },
  {
    id: 6,
    title: "Community Partnership Strengthens Our Impact",
    excerpt: "We're thrilled to announce new partnerships with local organizations that will help us expand our programs and reach more children in need.",
    date: "December 18, 2023",
    author: "U&I Team",
    category: "Partnership",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop&crop=center",
    featured: false
  }
];