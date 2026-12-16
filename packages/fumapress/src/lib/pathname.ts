/** Join paths with `/`, the first one is kept as-is (e.g. a base URL) */
export function joinPaths(...paths: string[]): string {
  let out = paths[0] ?? "";
  for (let i = 1; i < paths.length; i++) {
    let p = paths[i]!;
    if (p.startsWith("/")) p = p.slice(1);
    if (p.endsWith("/")) p = p.slice(0, -1);
    // skip empty and `.` segments, e.g. a relative `BASE_URL` of `./`
    if (p.length === 0 || p === ".") continue;

    out = out.endsWith("/") ? out + p : `${out}/${p}`;
  }

  return out;
}

const PATHNAME_SEGMENT_REGEX = /^[A-Za-z0-9\-._~!$&'()*+,;=:@]+$/;

/** Check if the string is a full pathname (one that does not include `.` or `..`) */
export function isFullPathname(s: string) {
  return (
    s.startsWith("/") &&
    s
      .slice(1)
      .split("/")
      .every((seg) => seg !== "." && seg !== ".." && PATHNAME_SEGMENT_REGEX.test(seg))
  );
}

/** the text of an encoded pathname: a malformed segment, or one with an encoded slash, stays as it is */
export function decodePathname(pathname: string): string {
  const out: string[] = [];
  for (const segment of pathname.split("/")) {
    let text = segment;
    try {
      text = decodeURIComponent(segment);
    } catch {}
    out.push(text.includes("/") ? segment : text);
  }
  return out.join("/");
}

/** the text of `staticPaths`, which can be the encoded slugs of content pages */
export function decodeStaticPaths<T extends string[] | string[][]>(staticPaths: T): T {
  const out: (string | string[])[] = [];
  for (const entry of staticPaths)
    out.push(typeof entry === "string" ? decodePathname(entry) : entry.map(decodePathname));
  return out as T;
}
