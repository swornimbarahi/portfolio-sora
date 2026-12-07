import { form, input, term, line, scrollDown } from "./dom.js";
import { run, echoCommand } from "./terminal.js";
import { commandNames } from "./commands/index.js";
import { previous, next } from "./history.js";
import { clear } from "./commands/system.js";

const complete = () => {
  const v = input.value.trim().toLowerCase();
  if (!v || v.includes(" ")) return;
  const matches = commandNames.filter((n) => n.startsWith(v));
  if (matches.length === 1) {
    input.value = matches[0];
  } else if (matches.length > 1) {
    echoCommand(input.value);
    line(matches.join("  "), "dim");
    scrollDown();
  }
};

export const bindInput = () => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value;
    input.value = "";
    run(value);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      input.value = previous();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      input.value = next();
    } else if (e.key === "Tab") {
      e.preventDefault();
      complete();
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      clear();
    }
  });

  // Focus the prompt when clicking empty space, but not when selecting text or using links.
  term.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    if (String(window.getSelection())) return;
    input.focus();
  });
};
