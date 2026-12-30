import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const LOGIN = "sumitparakh";
const FIRST_YEAR = 2018;
const currentYear = new Date().getUTCFullYear();

const years: number[] = [];
for (let year = FIRST_YEAR; year <= currentYear; year += 1) {
  years.push(year);
}

interface RawDay {
  date: string;
  contributionCount: number;
  contributionLevel: string;
}

interface RawCollection {
  contributionCalendar: {
    totalContributions: number;
    weeks: { contributionDays: RawDay[] }[];
  };
}

interface GraphQLResponse {
  data?: { user?: Record<string, RawCollection> };
  errors?: { message: string }[];
}

interface ContributionYear {
  year: number;
  total: number;
  activeDays: { date: string; count: number; level: 1 | 2 | 3 | 4 }[];
}

const LEVELS: Record<string, 1 | 2 | 3 | 4> = {
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const calendars = years
  .map(
    (year) =>
      `y${year}: contributionsCollection(from: "${year}-01-01T00:00:00Z", to: "${year}-12-31T23:59:59Z") { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } }`,
  )
  .join("\n");

const query = `query { user(login: "${LOGIN}") { ${calendars} } }`;

async function fetchContributions(): Promise<GraphQLResponse> {
  const token = process.env.GITHUB_TOKEN;

  if (token) {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "sumitparakh-portfolio",
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
    }

    return (await response.json()) as GraphQLResponse;
  }

  const output = execFileSync(
    "gh",
    ["api", "graphql", "-f", `query=${query}`],
    { encoding: "utf8" },
  );

  return JSON.parse(output) as GraphQLResponse;
}

function toYears(response: GraphQLResponse): ContributionYear[] {
  if (response.errors?.length) {
    throw new Error(response.errors.map((error) => error.message).join("\n"));
  }

  const user = response.data?.user;
  if (!user) throw new Error("GitHub response contained no user data.");

  return Object.entries(user)
    .map(([key, collection]) => {
      const year = Number(key.replace(/^y/, ""));
      const calendar = collection.contributionCalendar;
      const activeDays = calendar.weeks
        .flatMap((week) => week.contributionDays)
        .filter((day) => day.date.startsWith(`${year}-`) && day.contributionCount > 0)
        .map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: LEVELS[day.contributionLevel] ?? 1,
        }));

      return { year, total: calendar.totalContributions, activeDays };
    })
    .sort((a, b) => b.year - a.year);
}

function render(data: ContributionYear[]): string {
  const lines: string[] = [];
  lines.push('import type { ContributionYear } from "./types";');
  lines.push("");
  lines.push("/*");
  lines.push("  Snapshot of public GitHub contributions from the GitHub GraphQL");
  lines.push("  contributionsCollection calendar. Refresh with `npm run sync:contributions`.");
  lines.push("*/");
  lines.push("");
  lines.push("export const contributions: ContributionYear[] = [");

  for (const year of data) {
    lines.push("  {");
    lines.push(`    year: ${year.year},`);
    lines.push(`    total: ${year.total},`);
    lines.push("    activeDays: [");
    for (const day of year.activeDays) {
      lines.push(`      { date: "${day.date}", count: ${day.count}, level: ${day.level} },`);
    }
    lines.push("    ],");
    lines.push("  },");
  }

  lines.push("];");
  lines.push("");
  return lines.join("\n");
}

async function main(): Promise<void> {
  const response = await fetchContributions();
  const contributionYears = toYears(response);
  const outputPath = path.resolve(process.cwd(), "content/contributions.ts");

  fs.writeFileSync(outputPath, render(contributionYears), "utf8");
  console.log(
    `Wrote ${contributionYears.length} contribution years (${contributionYears
      .map((year) => `${year.year}: ${year.total}`)
      .join(", ")}) to ${path.relative(process.cwd(), outputPath)}.`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
