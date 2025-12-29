
export interface Milestone {
  year: number;
  title: string;
  description: string;
  image: string;
  category: 'F1' | 'Personal' | 'Social';
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  category: string;
}

export interface FanMessage {
  id: string;
  name: string;
  message: string;
  date: string;
}
