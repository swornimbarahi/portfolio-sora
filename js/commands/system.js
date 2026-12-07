// Shell-flavored commands that don't display portfolio copy.
import { line, out } from "../dom.js";
import { history } from "../history.js";
import { THEMES } from "../config/themes.js";
import { FILES } from "../config/help.js";
import { MESSAGES } from "../config/messages.js";
import { currentTheme, setTheme } from "../theme.js";

export const theme = ([name]) => {
  const options = "Options: " + THEMES.join(", ");
  if (!name) return line(`Current theme: ${currentTheme()}. ${options}`);
  if (!THEMES.includes(name)) {
    return line(`theme: unknown theme '${name}'. ${options}`, "accent");
  }
  setTheme(name);
  line(`Theme set to ${name}.`);
};

export const historyCmd = () => {
  if (!history.length) return line(MESSAGES.noHistory, "dim");
  history.forEach((h, i) => line(String(i + 1).padStart(3) + "  " + h));
};

export const clear = () => {
  out.textContent = "";
};

export const echo = (args) => line(args.join(" "));
export const date = () => line(new Date().toString());
export const ls = () => line(FILES.join("  "));
export const sudo = () => line(MESSAGES.sudo, "accent");
