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
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d5024.013593176901!2d76.98829267504433!3d10.948225989211215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDU2JzUzLjYiTiA3NsKwNTknMjcuMSJF!5e1!3m2!1sen!2sin!4v1762769989956!5m2!1sen!2sin",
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
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5023.047417691585!2d77.04583219999999!3d11.0050411!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8571abe880d93%3A0x4f4a6fd61e292428!2sGovernment%20Boys%20Higher%20Secondary%20School!5e1!3m2!1sen!2sin!4v1762770110587!5m2!1sen!2sin",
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
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5023.338537432812!2d76.9715913!3d10.987952600000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8599f27d3299b%3A0x4f1647b69e7eede1!2sDon%20Bosco%20Anbu%20Illam%20Coimbatore!5e1!3m2!1sen!2sin!4v1762770394477!5m2!1sen!2sin",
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
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5022.3658338027935!2d76.984629!3d11.0449474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8586c53def029%3A0xf367f942e79a8f3f!2sMarialaya!5e1!3m2!1sen!2sin!4v1762769865090!5m2!1sen!2sin",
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
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d5023.251472382335!2d76.838579!3d10.993065999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDU5JzM1LjAiTiA3NsKwNTAnMTguOSJF!5e1!3m2!1sen!2sin!4v1762770476328!5m2!1sen!2sin",
    programs: ["Education", "Special Needs Support", "Therapy"],
    rating: 4.8
  }
];