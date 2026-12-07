import { line, row, el, cmdButton } from "../dom.js";
import { HELP, HELP_TIP } from "../config/help.js";
import { THEMES } from "../config/themes.js";

export const help = () => {
  line("Available commands:", "bold");
  HELP.forEach(([cmd, desc]) => {
    const suffix = cmd.startsWith("theme") ? ": " + THEMES.join(", ") : "";
    row(cmdButton(cmd.split(" ")[0], cmd), el("span", "dim", desc + suffix));
  });
  line(HELP_TIP, "dim");
};
