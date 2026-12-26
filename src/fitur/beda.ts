import { diffLines } from "diff";
export function beda(a: string, b: string) {
  return diffLines(a, b)
    .map((x) =>
      x.value
        .replace(/^(.+)/gm, (x.added ? "+ " : x.removed ? "- " : "  ") + "$1")
        .trimEnd(),
    )
    .join("\n");
}
