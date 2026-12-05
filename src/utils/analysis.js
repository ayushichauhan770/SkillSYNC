export function buildGap(detectedSkills, role) {
  if (!role) return null;
  const skills = role.skills.map((skill) => {
    const found = detectedSkills.find((item) => item.name === skill.name);
    return {
      ...skill,
      detected: Boolean(found),
      studentLevel: found ? found.level : 0,
    };
  });
  const matched = skills.filter((skill) => skill.detected);
  const missing = skills.filter((skill) => !skill.detected);
  const totalWeight = skills.reduce((sum, skill) => sum + skill.weight, 0);
  const matchedWeight = matched.reduce((sum, skill) => sum + skill.weight, 0);
  const percentage = totalWeight ? Math.round((matchedWeight / totalWeight) * 100) : 0;
  const requiredNames = new Set(role.skills.map((skill) => skill.name));
  const extras = detectedSkills.filter((skill) => !requiredNames.has(skill.name));
  return { skills, matched, missing, percentage, totalWeight, matchedWeight, extras };
}

export function buildRoadmap(missing) {
  return [...missing]
    .sort((a, b) => b.weight - a.weight)
    .map((skill, index) => ({
      ...skill,
      priority: skill.weight >= 15 ? "High" : skill.weight >= 10 ? "Medium" : "Low",
      order: index + 1,
    }));
}

export function progressFrom(roadmap, statuses) {
  const total = roadmap.length;
  if (!total) {
    return { percentage: 0, completed: 0, ongoing: 0, pending: 0, total: 0, rows: [] };
  }
  const rows = roadmap.map((item) => ({
    ...item,
    status: statuses[item.name] || "Not Started",
  }));
  const completed = rows.filter((row) => row.status === "Completed").length;
  const ongoing = rows.filter((row) => row.status === "In Progress").length;
  const pending = rows.filter((row) => row.status === "Not Started").length;
  return {
    percentage: Math.round((completed / total) * 100),
    completed,
    ongoing,
    pending,
    total,
    rows,
  };
}

export function categoryComparison(gap) {
  const map = new Map();
  gap.skills.forEach((skill) => {
    const entry = map.get(skill.category) || { category: skill.category, matched: 0, missing: 0 };
    if (skill.detected) entry.matched += skill.weight;
    else entry.missing += skill.weight;
    map.set(skill.category, entry);
  });
  return [...map.values()];
}

export const STATUS_OPTIONS = ["Not Started", "In Progress", "Completed"];
