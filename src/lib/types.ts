export type UserType = "researcher" | "company" | "investor";

export interface User {
  id: string;
  email: string;
  user_type: UserType;
  created_at: string;
}

export interface Profile {
  user_id: string;
  name: string;
  short_description: string;
  country: string;
  website: string;
}

export interface ResearcherRow {
  user_id: string;
  institution: string;
  field: string;
  trl_level: number;
  publication_count: number;
  patent_count: number;
  looking_for: "funding" | "industry_partner" | "spin_off";
  mas: number;
  tiss: number;
  ftms: number;
  lals: number;
  cps: number;
  project_title: string;
  abstract: string;
}

export interface InvestorRow {
  user_id: string;
  investor_type: "vc" | "corporate_vc" | "angel" | "grant";
  ticket_min: number;
  ticket_max: number;
  stage_focus: "pre_seed" | "seed" | "series_a" | "growth";
  risk_appetite: "low" | "medium" | "high";
}

export interface Tag {
  id: string;
  name: string;
  category: "technology" | "industry" | "application";
}

export interface ResearcherCardData extends ResearcherRow, Profile {
  tags: Tag[];
  saved: boolean;
  swipe_action: "like" | "dislike" | null;
  meeting_status: string | null;
}

export interface InvestorListItem extends InvestorRow, Profile {}
