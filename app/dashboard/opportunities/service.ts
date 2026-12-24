import { supabase } from "../../../lib/supabase";
import type { Opportunity } from "./data";

export async function fetchOpportunities(): Promise<Opportunity[]> {
  const allRows = [];
  const pageSize = 500;
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from("opportunities")
      .select("*")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      throw new Error(error.message);
    }

    if (!data) break;

    allRows.push(...data);

    if (data.length < pageSize) break;

    from += pageSize;
  }

  return allRows.map((row) => ({
    id: row.id,
    name: row.name,
    organization: row.organization,
    category: row.category,
    subjects: row.subjects ?? [],
    description: row.description,
    website: row.website,
    eligibleGrades: row.eligible_grades,
    minimumGPA: row.minimum_gpa,
    eligibleRegions: row.eligible_regions,
    eligibilityNotes: row.eligibility_notes ?? [],
    difficulty: row.difficulty,
    recommendedSkills: row.recommended_skills ?? [],
    recommendedExperience: row.recommended_experience ?? [],
    format: row.format ?? "Varies",
    cost: row.cost,
    deadline: row.deadline,
    duration: row.duration ?? "Not specified",
    verified: row.verified,
    lastVerified: row.last_verified,
  }));
}