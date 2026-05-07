import type { ChatMessage, GameSession, UserProfile } from "@/types";

export const currentUser: UserProfile = {
  uid: "u1",
  name: "Aarav Mehta",
  email: "aarav@playnear.app",
  profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Aarav",
  sports: ["Cricket", "Badminton", "Chess"],
  skillLevel: "Intermediate",
  bio: "Weekend cricketer, late-night chess player, and reliable doubles partner.",
  rating: 4.8,
  latitude: 12.9716,
  longitude: 77.5946,
  verified: true,
  badges: ["Matchmaker", "Fast Reply", "Fair Play"]
};

export const users: UserProfile[] = [
  currentUser,
  {
    uid: "u2",
    name: "Riya Kapoor",
    email: "riya@playnear.app",
    profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Riya",
    sports: ["Football", "Volleyball"],
    skillLevel: "Competitive",
    bio: "Futsal captain. Always carrying cones.",
    rating: 4.9,
    latitude: 12.9698,
    longitude: 77.75,
    verified: true,
    badges: ["Verified Host", "Team Builder"]
  },
  {
    uid: "u3",
    name: "Kabir Shah",
    email: "kabir@playnear.app",
    profileImage: "https://api.dicebear.com/9.x/notionists/svg?seed=Kabir",
    sports: ["Chess", "BGMI"],
    skillLevel: "Casual",
    bio: "Coffee, blitz chess, and ranked squads.",
    rating: 4.6,
    latitude: 12.9352,
    longitude: 77.6245,
    badges: ["Calm Closer"]
  }
];

export const games: GameSession[] = [];

export const messages: ChatMessage[] = [];
