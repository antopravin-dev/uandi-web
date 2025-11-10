export interface LearningCenters {
  id: number,
  name: string,
  image: string | undefined,
  slug: string,
  description: string | null,
  stats: string | null,
  established: string | null,
  location: string,
  mapEmbedUrl?: string | null,
  programs: string[],
  rating: number
}

export const centers: LearningCenters[] = [
  {
    id: 1,
    slug: "mount-carmel-1",
    name: "Mount Carmel 1",
    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=300&fit=crop&crop=center",
    description: "A loving home providing care and education for children in need. Our longest-running center, Mount Carmel 1 has been a beacon of hope for over three decades.",
    stats: "120+ Children",
    established: "Since 1985",
    location: "Coimbatore, Tamil Nadu",
    programs: ["Education", "Healthcare", "Life Skills"],
    rating: 4.9
  },
  {
    id: 2,
    name: "Mount Carmel 2",
    slug: "mount-carmel-2",
    image: "https://images.unsplash.com/photo-1600792170156-7fdc12ed6733?w=400&h=300&fit=crop&crop=center",
    description: "Safe haven nurturing young minds and hearts with dedicated care. This center focuses on holistic development and academic excellence.",
    stats: "85+ Children",
    established: "Since 1992",
    location: "Coimbatore, Tamil Nadu",
    programs: ["Education", "Arts & Crafts", "Sports"],
    rating: 4.8
  },
  {
    id: 3,
    name: "Don Bosco",
    slug: "don-bosco",
    image: "https://images.unsplash.com/photo-1739242621239-af87dca49b5f?w=400&h=300&fit=crop&crop=center",
    description: "Building character and providing hope for tomorrow's leaders. Don Bosco emphasizes values-based education and leadership development.",
    stats: "95+ Children",
    established: "Since 1978",
    location: "Coimbatore, Tamil Nadu",
    programs: ["Education", "Vocational Training", "Mentorship"],
    rating: 4.9
  },
  {
    id: 4,
    name: "Mariyalaya",
    slug: "mariyalaya",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop&crop=center",
    description: "A home where children find love, support and guidance daily. Mariyalaya creates a family-like environment for every child.",
    stats: "110+ Children",
    established: "Since 1988",
    location: "Coimbatore, Tamil Nadu",
    programs: ["Education", "Counseling", "Recreation"],
    rating: 4.7
  },
  {
    id: 5,
    name: "Open Hands",
    slug: "open-hands",
    image: "https://images.unsplash.com/photo-1735966329265-6b57ed8dd2ef?w=400&h=300&fit=crop&crop=center",
    description: "Opening doors to bright futures for every child with compassion. Open Hands focuses on inclusive education and special needs support.",
    stats: "75+ Children",
    established: "Since 1995",
    location: "Coimbatore, Tamil Nadu",
    programs: ["Education", "Special Needs Support", "Therapy"],
    rating: 4.8
  }
];