import { help } from "./help.js";
import * as content from "./content.js";
import * as system from "./system.js";

const commands = {
  help,
  experience: content.experience,
  education: content.education,
  skills: content.skills,
  projects: content.projects,
  contact: content.contact,
  resume: content.resume,
  whoami: content.whoami,
  theme: system.theme,
  history: system.historyCmd,
  clear: system.clear,
  echo: system.echo,
  date: system.date,
  ls: system.ls,
  sudo: system.sudo,
};

// Aliases work but are hidden from Tab completion.
const aliases = { exp: "experience", work: "experience", "?": "help" };

export const commandNames = Object.keys(commands);

export const findCommand = (name) => {
  const key = name.toLowerCase();
  const target = Object.prototype.hasOwnProperty.call(aliases, key) ? aliases[key] : key;
  return Object.prototype.hasOwnProperty.call(commands, target) ? commands[target] : null;
};
