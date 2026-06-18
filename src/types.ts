export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string; // Lucide icon
  accentClass: string;
  tag: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface LoaderTemplate {
  name: string;
  css: string;
  html: string;
}
