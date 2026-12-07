// Small DOM helpers. Text is always inserted via textContent / text nodes (never innerHTML).
export const out = document.getElementById("output");
export const form = document.getElementById("prompt");
export const input = document.getElementById("input");
export const term = document.getElementById("terminal");

export const RUN_EVENT = "run-command";

export const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};

const toNode = (x) => (typeof x === "string" ? document.createTextNode(x) : x);

export const link = (href, text) => {
  const a = el("a", "", text || href);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
};

// Clicking asks the terminal to run the command (see terminal.js), so this module
// doesn't need to import it.
export const cmdButton = (command, label) => {
  const b = el("button", "cmd", label || command);
  b.type = "button";
  b.addEventListener("click", () =>
    document.dispatchEvent(new CustomEvent(RUN_EVENT, { detail: command }))
  );
  return b;
};

export const block = (...children) => {
  const d = el("div", "block");
  d.append(...children.map(toNode));
  out.append(d);
  return d;
};

export const line = (text, cls) => block(el("span", cls || "", text));

export const row = (left, ...right) => {
  const r = el("div", "row");
  const value = el("span");
  value.append(...right.map(toNode));
  r.append(toNode(left), value);
  out.append(r);
};

export const scrollDown = () => window.scrollTo(0, document.body.scrollHeight);
