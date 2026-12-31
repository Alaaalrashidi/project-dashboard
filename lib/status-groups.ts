import { statuses, type Project } from "./projects";

const sumCost = (projects: Project[]) => projects.reduce((sum, project) => sum + project.cost, 0);

/** The number, share and cost of the projects in each status. */
export function groupByStatus(projects: Project[]) {
  return statuses.map((status) => {
    const found = projects.filter((project) => project.status === status);
    const share = projects.length ? Math.round((found.length / projects.length) * 100) : 0;
    return { status, count: found.length, share, cost: sumCost(found) };
  });
}

/** What the projects cost together, without the cancelled ones. */
export function activeCost(projects: Project[]) {
  return sumCost(projects.filter((project) => project.status !== "cancelled"));
}
