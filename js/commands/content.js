// Commands that display the copy from js/config/*.
import { block, line, row, el, link } from "../dom.js";
import { PROFILE } from "../config/profile.js";
import { EXPERIENCE } from "../config/experience.js";
import { EDUCATION } from "../config/education.js";
import { SKILLS } from "../config/skills.js";
import { PROJECTS } from "../config/projects.js";

const bullets = (parent, items) =>
  items.forEach((n) => parent.append(el("div", "", "- " + n)));

export const experience = () => {
  EXPERIENCE.forEach((e) => {
    const d = block(el("span", "bold accent", e.title), " @ ", link(e.site, e.company));
    d.append(el("div", "dim", [e.location, e.dates].filter(Boolean).join(" | ")));
    bullets(d, e.notes);
  });
};

export const education = () => {
  const d = block(el("span", "bold accent", EDUCATION.degree), ", " + EDUCATION.school);
  d.append(el("div", "dim", EDUCATION.dates + " | GPA " + EDUCATION.gpa));
  bullets(d, EDUCATION.awards);
};

export const skills = () => {
  SKILLS.forEach(([category, tools]) => row(el("span", "dim", category), tools));
};

export const projects = () => {
  PROJECTS.forEach(([name, desc, href]) => row(link(href, name), desc));
  line("Everything else: " + PROFILE.links.github, "dim");
};

export const contact = () => {
  row(el("span", "dim", "email"), link("mailto:" + PROFILE.email, PROFILE.email));
  row(el("span", "dim", "github"), link(PROFILE.links.github));
  row(el("span", "dim", "linkedin"), link(PROFILE.links.linkedin));
};

export const resume = () => {
  block("Opening ", link(PROFILE.resume, "resume.pdf"), "...");
  window.open(PROFILE.resume, "_blank", "noopener");
};

export const whoami = () => {
  line(PROFILE.name + ", " + PROFILE.role.toLowerCase() + ".");
};
