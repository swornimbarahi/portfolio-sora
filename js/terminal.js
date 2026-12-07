import { out, el, block, line, cmdButton, scrollDown, RUN_EVENT } from "./dom.js";
import { findCommand } from "./commands/index.js";
import { addToHistory } from "./history.js";
import { PROMPT, MESSAGES } from "./config/messages.js";
import { PROFILE } from "./config/profile.js";
import { BANNER } from "./config/banner.js";

// Prints a past prompt line followed by the text that was typed.
export const echoCommand = (text) => {
  const d = el("div", "echo");
  const ps1 = el("span", "ps1");
  ps1.append(
    el("span", "user", PROMPT.user),
    el("span", "sep", ":"),
    el("span", "path", PROMPT.path),
    el("span", "sep", "$")
  );
  d.append(ps1, document.createTextNode(text));
  out.append(d);
};

export const run = (raw) => {
  const text = raw.trim();
  echoCommand(raw);
  if (!text) return scrollDown();
  addToHistory(text);

  const [name, ...args] = text.split(/\s+/);
  const command = findCommand(name);
  if (command) {
    command(args);
  } else {
    block(
      el("span", "accent", MESSAGES.notFound(name)),
      cmdButton("help"),
      el("span", "accent", ".")
    );
  }
  scrollDown();
};

export const boot = () => {
  document.addEventListener(RUN_EVENT, (e) => run(e.detail));

  out.append(el("pre", "banner", BANNER));
  line(MESSAGES.welcome(PROFILE), "bold");

  const intro = block(
    el("span", "dim", "Type "),
    cmdButton("help"),
    el("span", "dim", " to see commands, or click one: ")
  );
  MESSAGES.suggested.forEach((cmd, i) => {
    if (i) intro.append(el("span", "dim", ", "));
    intro.append(cmdButton(cmd));
  });
  intro.append(el("span", "dim", "."));
};
