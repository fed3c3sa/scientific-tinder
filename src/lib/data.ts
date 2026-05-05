import users from "@/data/seed/users.json";
import profiles from "@/data/seed/profiles.json";
import researchersJson from "@/data/seed/researcher_profiles.json";
import investorsJson from "@/data/seed/investor_profiles.json";
import companiesJson from "@/data/seed/company_profiles.json";
import tagsJson from "@/data/seed/tags.json";
import userTagsJson from "@/data/seed/user_tags.json";
import swipesJson from "@/data/seed/swipes.json";
import { computeScores, projectFromField } from "./scoring";
import type { InvestorListItem, Profile, ResearcherCardData, ResearcherRow, Tag, UserType } from "./types";

interface RawResearcher {
  user_id: string;
  institution: string;
  field: string;
  trl_level: number;
  publication_count: number;
  patent_count: number;
  looking_for: string;
}

interface RawInvestor {
  user_id: string;
  investor_type: string;
  ticket_min: number;
  ticket_max: number;
  stage_focus: string;
  risk_appetite: string;
}

interface RawProfile {
  user_id: string;
  name: string;
  short_description: string;
  country: string;
  website: string;
}

interface RawUser {
  id: string;
  email: string;
  user_type: string;
  created_at: string;
}

interface RawUserTag {
  user_id: string;
  tag_id: string;
  weight: number;
}

interface RawSwipe {
  from_user_id: string;
  to_user_id: string;
  action: string;
  created_at: string;
}

const profileById = new Map<string, Profile>(
  (profiles as RawProfile[]).map((p) => [p.user_id, p as Profile]),
);

const userTypeById = new Map<string, UserType>(
  (users as RawUser[]).map((u) => [u.id, u.user_type as UserType]),
);

const tagsById = new Map<string, Tag>(
  (tagsJson as Tag[]).map((t) => [t.id, t]),
);

const tagsByUser = new Map<string, Tag[]>();
for (const ut of userTagsJson as RawUserTag[]) {
  const tag = tagsById.get(ut.tag_id);
  if (!tag) continue;
  const list = tagsByUser.get(ut.user_id) ?? [];
  list.push(tag);
  tagsByUser.set(ut.user_id, list);
}

function buildResearcherRow(r: RawResearcher): ResearcherRow & Profile {
  const tagsForUser = tagsByUser.get(r.user_id) ?? [];
  const techTagCount = tagsForUser.filter((t) => t.category === "technology").length;
  const industryTagCount = tagsForUser.filter((t) => t.category === "industry").length;
  const appTagCount = tagsForUser.filter((t) => t.category === "application").length;
  const scores = computeScores({
    user_id: r.user_id,
    trl_level: r.trl_level,
    publication_count: r.publication_count,
    patent_count: r.patent_count,
    techTagCount,
    industryTagCount,
    appTagCount,
  });
  const proj = projectFromField(r.field);
  const profile = profileById.get(r.user_id)!;
  return {
    user_id: r.user_id,
    institution: r.institution,
    field: r.field,
    trl_level: r.trl_level,
    publication_count: r.publication_count,
    patent_count: r.patent_count,
    looking_for: r.looking_for as ResearcherRow["looking_for"],
    mas: scores.mas,
    tiss: scores.tiss,
    ftms: scores.ftms,
    lals: scores.lals,
    cps: scores.cps,
    project_title: proj.title,
    abstract: proj.abstract,
    name: profile.name,
    short_description: profile.short_description,
    country: profile.country,
    website: profile.website,
  };
}

const RESEARCHERS: Array<ResearcherRow & Profile> = (researchersJson as RawResearcher[]).map(buildResearcherRow);
const INVESTORS: InvestorListItem[] = (investorsJson as RawInvestor[]).map((i) => {
  const profile = profileById.get(i.user_id)!;
  return {
    ...(i as InvestorListItem),
    name: profile.name,
    short_description: profile.short_description,
    country: profile.country,
    website: profile.website,
  };
});

const SWIPES_BY_TARGET = new Map<string, RawSwipe[]>();
for (const s of swipesJson as RawSwipe[]) {
  const list = SWIPES_BY_TARGET.get(s.to_user_id) ?? [];
  list.push(s);
  SWIPES_BY_TARGET.set(s.to_user_id, list);
}

export interface ListFilters {
  cps_min?: number;
  vertical?: string;
  search?: string;
  patent_only?: boolean;
}

export function allResearcherIds(): string[] {
  return RESEARCHERS.map((r) => r.user_id);
}

export function allResearchers(): Array<ResearcherRow & Profile> {
  return RESEARCHERS;
}

export function listInvestors(): InvestorListItem[] {
  return [...INVESTORS].sort((a, b) => a.name.localeCompare(b.name));
}

export function getInvestor(userId: string): InvestorListItem | null {
  return INVESTORS.find((i) => i.user_id === userId) ?? null;
}

export function getProfile(userId: string): Profile | null {
  return profileById.get(userId) ?? null;
}

export function getUserType(userId: string): UserType | null {
  return userTypeById.get(userId) ?? null;
}

export function getResearcherRowById(userId: string): (ResearcherRow & Profile) | null {
  return RESEARCHERS.find((r) => r.user_id === userId) ?? null;
}

export function listResearchersStatic(filters: ListFilters = {}): Array<ResearcherRow & Profile> {
  let rows = RESEARCHERS;
  if (filters.cps_min != null) rows = rows.filter((r) => r.cps >= filters.cps_min!);
  if (filters.vertical) rows = rows.filter((r) => r.field === filters.vertical);
  if (filters.patent_only) rows = rows.filter((r) => r.patent_count >= 1);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    rows = rows.filter(
      (r) =>
        r.project_title.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.institution.toLowerCase().includes(q) ||
        r.field.toLowerCase().includes(q),
    );
  }
  return [...rows].sort((a, b) => b.cps - a.cps);
}

export function listVerticals(): { field: string; count: number }[] {
  const m = new Map<string, number>();
  for (const r of RESEARCHERS) m.set(r.field, (m.get(r.field) ?? 0) + 1);
  return [...m.entries()].map(([field, count]) => ({ field, count })).sort((a, b) => b.count - a.count);
}

export function getTagsForUser(userId: string): Tag[] {
  return tagsByUser.get(userId) ?? [];
}

export interface SeededInvestorInterest extends InvestorListItem {
  source: "swipe";
  status: string;
}

export function seededLikersOf(researcherId: string): SeededInvestorInterest[] {
  const swipes = SWIPES_BY_TARGET.get(researcherId) ?? [];
  return swipes
    .filter((s) => s.action === "like")
    .map((s) => INVESTORS.find((i) => i.user_id === s.from_user_id))
    .filter((x): x is InvestorListItem => !!x)
    .map((i) => ({ ...i, source: "swipe" as const, status: "Liked you" }));
}

export function avgCps(): number {
  const a = RESEARCHERS.reduce((sum, r) => sum + r.cps, 0) / Math.max(1, RESEARCHERS.length);
  return Math.round(a * 10) / 10;
}

export function enrichWithViewer(
  rows: Array<ResearcherRow & Profile>,
  viewerState: { saved: Set<string>; swipes: Map<string, "like" | "dislike">; meetings: Map<string, string> },
): ResearcherCardData[] {
  return rows.map((r) => ({
    ...r,
    tags: tagsByUser.get(r.user_id) ?? [],
    saved: viewerState.saved.has(r.user_id),
    swipe_action: viewerState.swipes.get(r.user_id) ?? null,
    meeting_status: viewerState.meetings.get(r.user_id) ?? null,
  }));
}
