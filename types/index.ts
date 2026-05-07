export type Sport =
  | "Cricket"
  | "Football"
  | "Chess"
  | "Badminton"
  | "Volleyball"
  | "BGMI"
  | "Basketball"
  | "Tennis";

export type SkillLevel = "Beginner" | "Casual" | "Intermediate" | "Competitive" | "Pro";

export type UserProfile = {
  uid: string;
  name: string;
  email: string;
  profileImage: string;
  sports: Sport[];
  skillLevel: SkillLevel;
  bio: string;
  rating: number;
  latitude: number;
  longitude: number;
  verified?: boolean;
  badges?: string[];
};

export type GameSession = {
  gameId: string;
  hostId: string;
  hostName: string;
  hostImage: string;
  sport: Sport;
  date: string;
  time: string;
  locationName: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
  playersNeeded: number;
  joinedPlayers: string[];
  equipment: string[];
  skillLevel: SkillLevel;
  description: string;
  createdAt: string;
  bookmarked?: boolean;
  verifiedHost?: boolean;
};

export type ChatMessage = {
  id: string;
  gameId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
};

export type JoinRequest = {
  id: string;
  gameId: string;
  playerId: string;
  playerName: string;
  age: string;
  skillLevel: string;
  role: string;
  phone: string;
  message: string;
  status: "pending" | "accepted" | "declined";
  createdAt: string;
};

export const sports: Sport[] = [
  "Cricket",
  "Football",
  "Badminton",
  "Chess",
  "Volleyball",
  "BGMI",
  "Basketball",
  "Tennis"
];

export const skillLevels: SkillLevel[] = ["Beginner", "Casual", "Intermediate", "Competitive", "Pro"];
