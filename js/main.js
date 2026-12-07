import { input } from "./dom.js";
import { restoreTheme } from "./theme.js";
import { boot } from "./terminal.js";
import { bindInput } from "./input.js";

restoreTheme();
boot();
bindInput();
input.focus();
