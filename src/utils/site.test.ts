import { describe, expect, it } from "vitest";
import { canonicalUrl, withBase } from "./site";
import { getRepositoryBase } from "./repository-base.mjs";

describe("getRepositoryBase", () => {
  it("uses the repository path for project sites", () => {
    expect(getRepositoryBase("jesus-vegmed/portafolio")).toBe("/portafolio/");
  });

  it("serves user or organization sites from the domain root", () => {
    expect(getRepositoryBase("jesus-vegmed/jesus-vegmed.github.io")).toBe("/");
    expect(getRepositoryBase(undefined)).toBe("/");
  });
});

describe("withBase", () => {
  it("prefixes routes for a GitHub Pages project site", () => {
    expect(withBase("/projects/cafe-niebla/", "/portafolio/")).toBe(
      "/portafolio/projects/cafe-niebla/",
    );
  });

  it("leaves root-hosted routes and external URLs intact", () => {
    expect(withBase("/", "/")).toBe("/");
    expect(withBase("https://github.com/jesus-vegmed")).toBe(
      "https://github.com/jesus-vegmed",
    );
  });
});

describe("canonicalUrl", () => {
  const site = new URL("https://jesus-vegmed.github.io");

  it("adds the project prefix exactly once", () => {
    expect(canonicalUrl("/notes/", site, "/portafolio/").href).toBe(
      "https://jesus-vegmed.github.io/portafolio/notes/",
    );
    expect(canonicalUrl("/portafolio/notes/", site, "/portafolio/").href).toBe(
      "https://jesus-vegmed.github.io/portafolio/notes/",
    );
  });
});
