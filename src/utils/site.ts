export function withBase(path: string, base = import.meta.env.BASE_URL): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return `${base}${path.replace(/^\/+/, "")}`;
}

export function canonicalUrl(pathname: string, site: URL, base: string): URL {
  const url = new URL(pathname, site);
  const basePath = base.endsWith("/") ? base.slice(0, -1) : base;

  if (basePath && url.pathname !== basePath && !url.pathname.startsWith(`${basePath}/`)) {
    url.pathname = `${basePath}${url.pathname.startsWith("/") ? "" : "/"}${url.pathname}`;
  }

  return url;
}

export const contact = {
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || "",
  linkedin: import.meta.env.PUBLIC_LINKEDIN_URL || "",
};
