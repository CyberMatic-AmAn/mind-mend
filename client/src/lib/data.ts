import heroBg from "@assets/generated_images/minimalist_abstract_calming_gradient_landscape_for_mental_health_website.png";
import avatarPlaceholder from "@assets/generated_images/professional_friendly_ai_counselor_avatar.png";

export interface Agent {
  id: string;
  name: string;
  category: "health" | "career" | "academic" | "finance" | "social" | "personal";
  specialty: string;
  description: string;
  avatar: string;
  isOnline: boolean;
}

export const AGENTS: Agent[] = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    category: "health",
    specialty: "Holistic Health & Wellness",
    description: "Expert in physical well-being, nutrition advice, and sleep hygiene optimization.",
    avatar: avatarPlaceholder,
    isOnline: true,
  },
  {
    id: "2",
    name: "Marcus Thorne",
    category: "career",
    specialty: "Career Transitions & Growth",
    description: "Helping you navigate job markets, resume building, and leadership development.",
    avatar: avatarPlaceholder,
    isOnline: true,
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    category: "academic",
    specialty: "Study Strategies & Focus",
    description: "Support for students dealing with exam stress, thesis planning, and learning disabilities.",
    avatar: avatarPlaceholder,
    isOnline: false,
  },
  {
    id: "4",
    name: "James Sterling",
    category: "finance",
    specialty: "Personal Finance & Budgeting",
    description: "Practical advice on saving, debt management, and financial planning for the future.",
    avatar: avatarPlaceholder,
    isOnline: true,
  },
  {
    id: "5",
    name: "Maya Patel",
    category: "social",
    specialty: "Relationships & Communication",
    description: "Navigating family dynamics, friendships, and building stronger social connections.",
    avatar: avatarPlaceholder,
    isOnline: true,
  },
  {
    id: "6",
    name: "David Kim",
    category: "personal",
    specialty: "Personal Growth & Mindfulness",
    description: "Guidance on self-discovery, emotional resilience, and daily mindfulness practices.",
    avatar: avatarPlaceholder,
    isOnline: true,
  },
];

export const ASSETS = {
  heroBg,
  avatarPlaceholder
};
