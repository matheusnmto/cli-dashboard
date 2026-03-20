import fs from "fs";
import path from "path";

export interface Project {
  name: string;
  status: string;
  stack: string[];
  progress: number;
}

export function parseProjects(): Project[] {
  const filePath = path.resolve(process.cwd(), "..", "docs", "projetos.md");
  const content = fs.readFileSync(filePath, "utf-8");

  const lines = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("|"));

  if (lines.length < 3) {
    throw new Error("Tabela Markdown não encontrada em projetos.md");
  }

  // Skip header (line 0) and separator (line 1)
  return lines.slice(2).map((line) => {
    const cells = line
      .split("|")
      .filter(Boolean)
      .map((c) => c.trim());

    return {
      name: cells[0] ?? "",
      status: cells[1] ?? "",
      stack: (cells[2] ?? "").split(",").map((s) => s.trim()),
      progress: parseInt((cells[3] ?? "0").replace("%", ""), 10),
    };
  });
}
