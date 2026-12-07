export const history = [];
let index = 0;

export const addToHistory = (text) => {
  if (history[history.length - 1] !== text) history.push(text);
  index = history.length;
};

export const previous = () => {
  if (index > 0) index -= 1;
  return history[index] || "";
};

export const next = () => {
  index = Math.min(index + 1, history.length);
  return history[index] || "";
};
