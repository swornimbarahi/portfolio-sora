# portfolio-sora

A terminal-style portfolio. Plain HTML, CSS and vanilla JS (native ES modules): no framework, no build step.

## Run locally

```sh
python3 -m http.server 8000   # or any static server
```

Open http://localhost:8000 and type `help`. It must be served over http; ES modules do not load from `file://`.

## Edit content

Each type of copy has its own file in `js/config/`:

| File | Copy |
| --- | --- |
| `profile.js` | name, role, location, email, social links, resume path |
| `experience.js` | jobs and bullet points |
| `education.js` | school, GPA, awards |
| `skills.js` | skill categories |
| `projects.js` | project list |
| `help.js` | `help` text and `ls` file list |
| `messages.js` | prompt, welcome line, error messages |
| `banner.js` | ASCII banner |
| `themes.js` | theme names (colors are in `style.css`) |

## Code layout

```
js/
  main.js          entry point
  terminal.js      runs commands, prints the welcome banner
  input.js         keyboard handling, Tab completion, focus
  dom.js           DOM helpers (el, link, row, ...)
  history.js       command history
  theme.js         theme switching and persistence
  commands/        one function per command (index.js is the registry)
  config/          all copy (see above)
```

To add a command, write it in `js/commands/`, register it in `commands/index.js`, and add a line to `config/help.js`.

## Commands

`help`, `experience`, `projects`, `contact`, `resume`, `whoami`, `theme [dark|light|amber]`, `history`, `clear`, plus Tab completion and ↑/↓ history.

## Deploy

Any static host works. `_redirects` is for Netlify.
