export interface PodcastEpisode {
  id: string;
  title: string;
  episodeNumber: number;
  duration: string;
  publishDate: string;
  description: string;
  overthinkingCombatTip: string;
  keyTakeaways: string[];
}

export interface SoftwareTutorial {
  id: string;
  title: string;
  software: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  durationMinutes: number;
  description: string;
  skillsAcquired: string[];
  steps: { title: string; detail: string }[];
}

export interface AidImpact {
  type: "food" | "scholastic" | "digital";
  itemTitle: string;
  iconName: string;
  metricLabel: string;
  metricValue: string;
  progressPercent: number;
  currentFunding: number;
  targetFunding: number;
  recentDonationsCount: number;
  description: string;
}

export interface CoachMessage {
  id: string;
  sender: "user" | "coach";
  text: string;
  timestamp: Date;
}
