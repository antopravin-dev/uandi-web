import type { LucideIcon } from "lucide-react";
import { Heart, Users, BookOpen, Target, Award, Sparkles } from "lucide-react";

export interface MissionVisionItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface StoryHighlightParagraph {
  preHighlight: string;
  highlight: string;
  postHighlight: string;
}

export type StoryParagraph = string | StoryHighlightParagraph;

export interface ValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ImpactStat {
  number: string;
  label: string;
}

export interface CallToAction {
  title: string;
  description: string;
  primaryButton: string;
  secondaryButton: string;
}

export interface AboutData {
  hero: {
    title: string;
    subtitle: string;
  };
  missionVision: MissionVisionItem[];
  story: StoryParagraph[];
  values: ValueItem[];
  impactStats: ImpactStat[];
  callToAction: CallToAction;
}

export const aboutData: AboutData = {
  hero: {
    title: "About U&I Coimbatore",
    subtitle: "Empowering lives and building futures through education, community support, and meaningful connections."
  },
  missionVision: [
    {
      title: "Our Mission",
      description:
        "To empower underserved children and communities through quality education, mentorship, and holistic development programs. We believe every child deserves access to opportunities that unlock their potential and create lasting positive change.",
      icon: Target
    },
    {
      title: "Our Vision",
      description:
        "To create a world where every child has access to quality education and the support they need to thrive. We envision communities where learning, growth, and empowerment are accessible to all, regardless of background or circumstance.",
      icon: Sparkles
    }
  ],
  story: [
    {
      preHighlight: "U&I Coimbatore was founded in 2014 with a simple yet powerful belief: ",
      highlight: "every child deserves a chance to thrive",
      postHighlight: "."
    },
    "What started as a small initiative with 25 children and 15 dedicated volunteers has grown into a transformative movement that has touched thousands of lives across Coimbatore and beyond. Our journey began in a single learning center, where passionate volunteers came together to provide foundational literacy skills and mentorship to underserved children.",
    "Over the past decade, we've expanded our reach, established multiple centers, and developed comprehensive programs that go beyond traditional education. We've built strong partnerships with local schools, NGOs, and community organizations, creating a robust support network that amplifies our impact.",
    "Today, U&I Coimbatore stands as a testament to what's possible when a community comes together with purpose and passion. We continue to evolve, innovate, and expand our programs to meet the changing needs of the children and communities we serve."
  ],
  values: [
    {
      title: "Compassion",
      description:
        "We approach every interaction with empathy, understanding, and genuine care for the well-being of every child and community member.",
      icon: Heart
    },
    {
      title: "Education",
      description:
        "We believe education is the foundation of empowerment and work tirelessly to make quality learning accessible to all.",
      icon: BookOpen
    },
    {
      title: "Community",
      description:
        "We build strong, supportive communities where everyone can grow, learn, and thrive together.",
      icon: Users
    },
    {
      title: "Impact",
      description:
        "We measure our success by the positive, lasting change we create in the lives of children and their communities.",
      icon: Target
    },
    {
      title: "Excellence",
      description:
        "We strive for excellence in all our programs, continuously improving and innovating to deliver the best outcomes.",
      icon: Award
    },
    {
      title: "Empowerment",
      description:
        "We empower children, volunteers, and communities to realize their full potential and create their own paths to success.",
      icon: Sparkles
    }
  ],
  impactStats: [
    { number: "1000+", label: "Students Empowered" },
    { number: "200+", label: "Dedicated Volunteers" },
    { number: "10+", label: "Learning Centers" },
    { number: "10", label: "Years of Service" }
  ],
  callToAction: {
    title: "Join Us in Making a Difference",
    description:
      "Whether you're interested in volunteering, supporting our programs, or learning more about our work, we'd love to connect with you.",
    primaryButton: "Get Involved",
    secondaryButton: "Contact Us"
  }
};


