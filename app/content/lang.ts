export type Lang = "ar" | "en";

export function unlocalizedPath(path: string) {
  return path.replace(/^\/(?:en|ar)(?=\/|$)/, "") || "/";
}

export function localizedPath(path: string, lang: Lang) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = unlocalizedPath(path);
  return lang === "en" ? `/en${base === "/" ? "" : base}` : base;
}

export function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
