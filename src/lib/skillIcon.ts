/** Maps a CV skill label to an existing icon component, when one exists. */
export function skillIconKey(name: string): string | undefined {
  const key = name.trim().toLowerCase();
  if (key === "html") return "HTML";
  if (key === "css") return "CSS";
  if (key === "javascript") return "JavaScript";
  if (key === "typescript") return "TypeScript";
  if (key === "react") return "React";
  if (key.startsWith("next.js") || key === "nextjs" || key === "next") return "Next";
  if (key === "node.js" || key === "node") return "Node";
  if (key === "mysql") return "MySQL";
  if (key === "git") return "Git";
  if (key === "github") return "GitHub";
  if (key.startsWith("tailwind")) return "Tailwind";
  if (key === "figma") return "Figma";
  return undefined;
}
