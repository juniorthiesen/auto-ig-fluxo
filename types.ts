
export type Page = 'dashboard' | 'campaigns' | 'stories' | 'templates' | 'settings' | 'scheduler';

export interface InstagramAccount {
  username: string;
  profilePic: string;
}

export interface InstagramPost {
  id: string;
  mediaUrl: string;
  caption: string;
}

export interface InstagramStory {
  id: string;
  mediaUrl: string;
  expiresAt: string;
}

export enum TemplateType {
  COMMENT = 'Resposta de Comentário',
  INITIAL_DM = 'DM Inicial',
  FINAL_DM = 'DM Final'
}

export interface Template {
  id: string;
  name: string;
  type: TemplateType;
  content: string;
}

export interface KeywordRule {
  id: string;
  keyword: string;
  commentResponseTemplateId: string | null;
  initialDmTemplateId: string | null;
  finalDmTemplateId: string | null;
}

export interface Campaign {
  id: string;
  name: string;
  postId: string;
  postCaption: string;
  postImageUrl: string;
  comments: number;
  dms: number;
  linkClicks: number;
  isActive: boolean;
  rules: KeywordRule[];
}

export interface Kpi {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
}

export interface ChartDataPoint {
  name: string;
  comentarios: number;
  dms: number;
}

export interface AnalyticsData {
  kpis: Kpi[];
  performanceChart: ChartDataPoint[];
}

export interface StoryReplyRule {
  id: string;
  type: 'story' | 'global';
  storyId?: string;
  storyMediaUrl?: string;
  keywords: string;
  message: string;
}

export interface StoriesAutomation {
  mentions: {
    enabled: boolean;
    message: string;
  };
  replies: {
    enabled: boolean;
    rules: StoryReplyRule[];
  };
}

export interface ScheduledPost {
    id: string;
    mediaUrl: string;
    caption: string;
    scheduledAt: string; // ISO 8601 string
}
