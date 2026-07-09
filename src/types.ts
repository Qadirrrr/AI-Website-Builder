export interface Section {
  id: string;
  type: string;
  name: string;
  html: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  applied?: boolean;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  status: "LIVE" | "DRAFT";
  editedAt: string;
  sections: Section[];
}

export interface Template {
  id: string;
  name: string;
  category: "SaaS" | "Portfolio" | "E-commerce" | "Newsletter" | "Docs";
  rating: number;
  image: string;
  description: string;
  sections: Section[];
}
