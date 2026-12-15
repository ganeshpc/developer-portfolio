import { careerStart } from "@/data/profile";

export function yearsOfExperience(asOf: Date) {
  let years = asOf.getFullYear() - careerStart.year;
  if (asOf.getMonth() + 1 < careerStart.month) years -= 1;
  return Math.max(years, 0);
}

export function experienceSummary(years: number) {
  return `I'm a backend engineer with ${years}+ years building Java/Spring Boot and Node.js microservices, now focused on applied AI: LLM-powered tools in Python that cut incident investigation from hours to minutes. I take ownership of whatever the team needs, from legacy test suites to new AI initiatives.`;
}

export async function getYearsOfExperience() {
  "use cache";
  return yearsOfExperience(new Date());
}
