import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { sampleProjects, type Project } from "./projects";

// Submitted projects live in one file on this computer. To move to a database
// later, replace the insides of getProjects and saveProject.
const folder = path.join(process.cwd(), "data");
const file = path.join(folder, "projects.json");

async function readSubmitted(): Promise<Project[]> {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    // No file yet just means nothing was submitted. Any other problem must be seen.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

/** Every project, newest submission first, followed by the sample ones. */
export async function getProjects() {
  return [...(await readSubmitted()), ...sampleProjects];
}

let lastSave: Promise<void> = Promise.resolve();

/** Saves one at a time, so two engineers submitting together cannot overwrite each other. */
export function saveProject(project: Project) {
  const save = lastSave.then(async () => {
    const submitted = await readSubmitted();
    await mkdir(folder, { recursive: true });
    // Write a full copy first, then swap it in, so a crash cannot leave half a file.
    await writeFile(`${file}.tmp`, JSON.stringify([project, ...submitted], null, 2));
    await rename(`${file}.tmp`, file);
  });
  lastSave = save.catch(() => {});
  return save;
}
