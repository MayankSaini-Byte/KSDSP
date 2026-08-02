export type RoleStatus = "current" | "past";

export interface Role {
  id: string;
  org: string;
  title: string;
  start: string;
  end: string;
  location: string;
  status: RoleStatus;
  summary: string;
  highlights: string[];
  tags: string[];
}

export type CaseStorySize = "flagship" | "standard" | "compact";

export interface CaseStory {
  id: string;
  roleId: string;
  size: CaseStorySize;
  question: string;
  approach: string;
  outcome: string;
  tags: string[];
  contentType: "PRODUCTION" | "ACADEMIC" | "PERSONAL" | "EXPERIMENT";
}

export interface Education {
  institution: string;
  credential: string;
  start: string;
  end: string;
  note?: string;
}

export interface Certification {
  title: string;
  issuer: string;
}

export type SkillBucket = "comfortable" | "built-with" | "exploring";

export interface Skill {
  name: string;
  bucket: SkillBucket;
}

export type LabStatus =
  | "SHIPPED"
  | "EXPERIMENT"
  | "BROKEN BUT INTERESTING"
  | "WORKING ON IT"
  | "ARCHIVED";

export interface LabEntry {
  title: string;
  status: LabStatus;
  note: string;
}
