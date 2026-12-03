// app/portfolio/projects.ts
// Your project data lives here, separate from the layout code.
// To add a project later, add one more object to the list.

// The only categories allowed. TypeScript will warn us if we mistype one.
export type Category = "Living Rooms" | "Bedrooms" | "Commercial";

// The "shape" every project must have.
export type Project = {
  id: number;
  title: string;
  category: Category;
  image: string; // path inside the public folder
  description: string;
};

// PLACEHOLDERS: I only know you have 3 photos, so they repeat here to
// make the filter easy to test. Replace them with real projects and
// photos as you get them (put photos in public/images/).
export const projects: Project[] = [
  {
    id: 1,
    title: "Golden Hour Lounge",
    category: "Living Rooms",
    image: "/images/living-room.jpg",
    description: "Warm tones and layered lighting for a relaxed family lounge.",
  },
  {
    id: 2,
    title: "Modern Family Living",
    category: "Living Rooms",
    image: "/images/living-room.jpg",
    description: "Open-plan living that balances comfort and clean lines.",
  },
  {
    id: 3,
    title: "Serene Master Suite",
    category: "Bedrooms",
    image: "/images/bedroom.jpg",
    description: "A calm, layered bedroom designed for deep rest.",
  },
  {
    id: 4,
    title: "Guest Bedroom Retreat",
    category: "Bedrooms",
    image: "/images/bedroom.jpg",
    description: "Hotel-style comfort for guests, with smart storage.",
  },
  {
    id: 5,
    title: "Executive Office",
    category: "Commercial",
    image: "/images/office.jpg",
    description: "A focused workspace that still feels welcoming.",
  },
  {
    id: 6,
    title: "Studio Workspace",
    category: "Commercial",
    image: "/images/office.jpg",
    description: "Creative office design built around collaboration.",
  },
];