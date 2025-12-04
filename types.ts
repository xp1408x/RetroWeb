export interface Streamer {
  id: string;
  name: string;
  twitchUrl: string;
  youtubeUrl?: string;
  twitterUrl?: string;
  avatar: string; // URL to avatar image
  bio: string;
}

export interface ScheduleEntry {
  id: string;
  streamerId: string;
  game: string;
  platform: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM (24-hour format)
  title: string;
  description: string;
  image: string; // URL to game image
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  isActive: boolean;
  totalVotes: number;
}

export enum GeminiModel {
  FLASH = 'gemini-2.5-flash',
  PRO = 'gemini-3-pro-preview',
}
