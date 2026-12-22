export interface Milestone {
  id: number;
  date: string;
  title: string;
  description: string;
  icon: "stars" | "flowers" | "doubleHeart" | "mergedHeart";
  image: string;
  caption: string;
  gallery?: string[];
}

export const JOURNEY_MILESTONES: Milestone[] = [
  {
    id: 1,
    date: "2023",
    title: "Random Guys",
    description: "Just two random people, unaware that their paths would eventually become something special.",
    icon: "stars",
    image: "/images/stranger.jpg",
    caption: "Where two strangers quietly crossed paths",
  },
  {
    id: 2,
    date: "July 2024",
    title: "Friends",
    description: "A simple friendship started growing, and little conversations became part of our everyday lives.",
    icon: "flowers",
    image: "/images/friends.jpg",
    caption: "Little talks that turned into daily smiles",
  },
  {
    id: 3,
    date: "September 2024",
    title: "Best Friends Forever",
    description: "Somewhere between all the talks, laughs and moments, we became each other's favourite person.",
    icon: "doubleHeart",
    image: "/images/bff.jpg",
    caption: "Every laugh felt lighter with you around",
    gallery: [
      "/images/bff.jpg",
      "/images/bff2.jpg",
      "/images/bff3.jpg",
      "/images/bff4.jpg",
    ],
  },
  {
    id: 4,
    date: "September 2026",
    title: "Together, As a Couple",
    description: "And finally, our story found its most beautiful chapter. From random strangers to something truly special.",
    icon: "mergedHeart",
    image: "/images/bf.jpeg",
    caption: "Our favourite chapter, forever in the making",
    gallery: [
      "/images/bf.jpeg",
      "/images/bf2.jpg",
      "/images/bf3.jpeg",
      "/images/bf4.png",
      "/images/bf5.png",
      "/images/bf6.png",
    ],
  },
];
