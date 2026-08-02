import type { Skill } from "@/types/content";

// Only entries directly evidenced by the resume are seeded so far:
// - Celery/Redis/Vue.js are Kshitij's own self-reported "Top Skills" on LinkedIn.
// - PostgreSQL/Power BI come from the School ERP role's real deliverables.
// The rest of this list (ML/data-science stack, "currently exploring") needs
// Kshitij's direct confirmation before Phase 6 ships — do not expand this
// list by inference alone.
export const skills: Skill[] = [
  { name: "Celery", bucket: "comfortable" },
  { name: "Redis", bucket: "comfortable" },
  { name: "Vue.js", bucket: "comfortable" },
  { name: "PostgreSQL", bucket: "built-with" },
  { name: "Power BI", bucket: "built-with" },
];
