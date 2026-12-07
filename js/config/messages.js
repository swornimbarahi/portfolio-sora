export const PROMPT = { user: "guest@swornim", path: "~" };

export const MESSAGES = {
  welcome: (profile) => `Welcome to my portfolio. ${profile.name} - ${profile.role}.`,
  // Commands suggested as clickable buttons on the welcome line.
  suggested: ["experience", "projects", "contact"],
  notFound: (cmd) => `${cmd}: command not found. Try `,
  sudo: "guest is not in the sudoers file. This incident will be reported.",
  noHistory: "No history yet.",
};
