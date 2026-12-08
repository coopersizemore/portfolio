(() => {
  "use strict";

  const C = window.CONTENT; // from content.js

  // ==========================================================================
  // Helpers
  // ==========================================================================
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // A clickable command. Real <button>s so keyboards and screen readers treat them as controls.
  const cmd = (c, label) => `<button type="button" class="cmd" data-cmd="${esc(c)}">${label || esc(c)}</button>`;

  const ext = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;

  // Email is assembled at runtime so it never appears as plain text in the HTML,
  // which keeps it away from most spam scrapers.
  const EMAIL = ["coopergrayson04", "gmail.com"].join("@");

  const LINKS = {
    github: C.links.github,
    linkedin: C.links.linkedin,
    resume: C.links.resume,
    email: "mailto:" + EMAIL,
  };

  const ROOT = "/coopersizemore";

  // ==========================================================================
  // Filesystem, built from content.js
  // ==========================================================================
  const stack = (items) => `<div class="stack">${items.map(esc).join(" · ")}</div>`;

  const jobHTML = (j) => `
    <div class="item">
      <h3>${esc(j.title)} <span class="hl">@ ${esc(j.org)}</span></h3>
      <div class="meta">${esc(j.when)}, ${esc(j.where)}</div>
      <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      ${stack(j.stack)}
    </div>`;

  const projectHTML = (p) => `
    <div class="item">
      <h3>${esc(p.name)} <span class="hl">// ${esc(p.note)}</span></h3>
      <p>${esc(p.description)}</p>
      ${stack(p.stack)}
      ${p.url || p.live || p.demo
        ? `<div class="links">${p.live ? ext(p.live, p.live.replace(/^https?:\/\//, "")) : ""}${p.demo ? ext(p.demo, "Demo video") : ""}${p.url ? ext(p.url, "Source on GitHub") : ""}</div>`
        : ""}
    </div>`;

  const FS = {
    aboutme: {
      title: "about me",
      files: {
        "bio.txt": C.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join(""),
        "skills.txt": `
          <div class="item"><div class="kv">
            ${C.about.skills.map((s) => `<span class="dim">${esc(s.label.toLowerCase())}</span><span>${esc(s.items.join(", "))}</span>`).join("")}
          </div></div>`,
        "leadership.md": C.about.leadership
          .map((l) => `<div class="item"><h3>${esc(l.role)}</h3><p>${esc(l.text)}</p></div>`)
          .join(""),
      },
    },
    experience: {
      title: "experience",
      files: Object.fromEntries(C.experience.map((j) => [j.file, jobHTML(j)])),
    },
    projects: {
      title: "projects",
      files: Object.fromEntries(C.projects.map((p) => [p.file, projectHTML(p)])),
    },
    contact: {
      title: "contact",
      files: {
        "links.txt": `
          <p>${esc(C.contact)}</p>
          <div class="item"><div class="kv">
            <span class="dim">email</span><a href="${LINKS.email}">${esc(EMAIL.replace("@", " [at] "))}</a>
            <span class="dim">github</span>${ext(LINKS.github, "github.com/coopersizemore")}
            <span class="dim">linkedin</span>${ext(LINKS.linkedin, "linkedin.com/in/cooper-sizemore")}
            <span class="dim">resume</span>${ext(LINKS.resume, "resume.pdf")}
          </div></div>
          <p class="dim">Shortcuts: ${["github", "linkedin", "resume", "email"].map((k) => cmd(`open ${k}`)).join(", ")}</p>`,
      },
    },
  };

  const DIRS = Object.keys(FS);

  const COMMANDS = {
    help: "show this list",
    ls: "list directory contents",
    cd: "change directory (cd projects, cd .., cd -)",
    cat: "print a file (cat playls.md)",
    pwd: "print current directory",
    open: "open a link: github, linkedin, resume, or email",
    whoami: "who is this guy?",
    history: "show command history",
    clear: "clear the screen (ctrl+l)",
    gui: "switch to the classic site",
  };

  // ==========================================================================
  // DOM and state
  // ==========================================================================
  const $ = (id) => document.getElementById(id);
  const screen = $("screen");
  const output = $("output");
  const input = $("input");
  const form = $("form");
  const promptEl = $("prompt");
  const announcer = $("announce");
  const titleEl = document.querySelector(".term__title");
  const sideLinks = [...document.querySelectorAll(".side__nav [data-dir]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Only grab focus on devices with a mouse. On phones, focusing the input
  // pops up the keyboard and covers the content people are trying to read.
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  // On touch screens, drop the keyboard after a command so the output is readable
  // and the page doesn't shift around under it.
  const settle = () => (finePointer ? input.focus({ preventScroll: true }) : input.blur());

  document.querySelectorAll("[data-email]").forEach((a) => (a.href = LINKS.email));

  let cwd = null; // null = root, otherwise a key of FS
  let prevCwd = null; // for `cd -`
  const cmdHistory = [];
  let histIdx = 0;

  const pathOf = (dir) => (dir ? `~/${dir}` : "~");
  const promptHTML = () => `<span class="p">guest@coopersizemore:<span class="path">${pathOf(cwd)}</span>$</span>`;

  const announce = (text) => {
    announcer.textContent = "";
    // a fresh text node each time so repeated messages are still read
    requestAnimationFrame(() => (announcer.textContent = text));
  };

  function renderPrompt() {
    promptEl.innerHTML = promptHTML();
    titleEl.textContent = `guest@coopersizemore: ${pathOf(cwd)}`;
    sideLinks.forEach((el) => {
      const active = el.dataset.dir === cwd;
      el.classList.toggle("is-active", active);
      if (active) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
  }

  function print(html) {
    const el = document.createElement("div");
    el.className = "entry";
    el.innerHTML = html;
    output.appendChild(el);
    return el;
  }

  function scrollAfter(entry) {
    // Long output: show its start. Short output: stick to the bottom.
    if (entry && entry.offsetHeight > screen.clientHeight * 0.7) {
      screen.scrollTop = entry.offsetTop - screen.offsetTop - 12;
    } else {
      screen.scrollTop = screen.scrollHeight;
    }
  }

  // Resolve a path relative to cwd.
  // Returns { type: "root" } | { type: "dir", dir } | { type: "file", dir, name } | null
  function resolve(arg) {
    let dir = cwd;
    let file = null;
    let path = arg.trim();

    if (path.startsWith("~") || path.startsWith("/")) {
      dir = null;
      path = path.replace(/^~\/?/, "").replace(/^\/+/, "");
      if (path === "coopersizemore" || path.startsWith("coopersizemore/")) {
        path = path.slice("coopersizemore".length);
      }
    }

    const parts = path.split("/").filter((p) => p && p !== ".");
    for (const raw of parts) {
      const seg = raw.toLowerCase();
      if (file) return null; // can't descend into a file
      if (seg === "..") {
        dir = null;
        continue;
      }
      if (dir === null) {
        if (FS[seg]) dir = seg;
        else return null;
      } else {
        const files = FS[dir].files;
        const match = files[seg] ? seg : Object.keys(files).find((f) => f.split(".")[0] === seg);
        if (match) file = match;
        // Forgiving: "cd projects" from inside ~/experience means the sibling folder.
        // The tree is only one level deep, so this is never ambiguous.
        else if (FS[seg]) dir = seg;
        else return null;
      }
    }

    if (file) return { type: "file", dir, name: file };
    if (dir) return { type: "dir", dir };
    return { type: "root" };
  }

  const pageHTML = (dir) =>
    `<div class="page"><h2>${FS[dir].title}</h2>${Object.values(FS[dir].files).join("")}</div>
     <div class="hint">${cmd("ls")} lists files here, ${cmd("cd ..")} goes back, and ${cmd("help")} shows every command.</div>`;

  const lsRoot = () =>
    `<div class="ls">${DIRS.map((d) => cmd(`cd ${d}`, `<span class="dir">${d}/</span>`)).join("")}</div>`;

  const lsDir = (dir) =>
    `<div class="ls">${Object.keys(FS[dir].files)
      .map((f) => cmd(`cat ${f}`, esc(f)))
      .join("")}</div>`;

  // ==========================================================================
  // Commands. Each gets (args, flags) with flags like -la already split out.
  // ==========================================================================
  const handlers = {
    help() {
      const rows = Object.entries(COMMANDS)
        .map(([c, d]) => `${cmd(c)}<span class="dim">${d}</span>`)
        .join("");
      return `<div class="help">${rows}</div>
        <div class="hint">Tab autocompletes, the up and down arrows cycle history, and anything green is clickable.</div>`;
    },

    ls(args) {
      if (!args[0]) return cwd ? lsDir(cwd) : lsRoot();
      const r = resolve(args[0]);
      if (!r) return `<span class="err">ls: cannot access '${esc(args[0])}': No such file or directory</span>`;
      if (r.type === "root") return lsRoot();
      if (r.type === "dir") return lsDir(r.dir);
      return cmd(`cat ${r.dir === cwd ? r.name : `${r.dir}/${r.name}`}`, esc(r.name));
    },

    cd(args) {
      let target = args[0] || "~";
      if (target === "-") target = prevCwd ? `~/${prevCwd}` : "~";
      const r = resolve(target);
      if (!r) return `<span class="err">cd: no such file or directory: ${esc(target)}</span>`;
      if (r.type === "file") return `<span class="err">cd: not a directory: ${esc(target)}</span>`;
      prevCwd = cwd;
      cwd = r.type === "dir" ? r.dir : null;
      renderPrompt();
      window.history.replaceState(null, "", cwd ? `#${cwd}` : location.pathname);
      announce(cwd ? `Showing ${FS[cwd].title}.` : "Back at the top level.");
      return cwd ? pageHTML(cwd) : "";
    },

    cat(args) {
      if (!args[0]) return `<span class="err">cat: missing file name</span> <span class="dim">Try</span> ${cmd("ls")}`;
      const r = resolve(args[0]);
      if (!r) return `<span class="err">cat: ${esc(args[0])}: No such file or directory</span>`;
      if (r.type !== "file")
        return `<span class="err">cat: ${esc(args[0])}: Is a directory</span> <span class="dim">Try</span> ${cmd(
          `cd ${r.dir || "~"}`
        )}`;
      return `<div class="page">${FS[r.dir].files[r.name]}</div>`;
    },

    pwd() {
      return cwd ? `${ROOT}/${cwd}` : ROOT;
    },

    whoami() {
      return `<div class="page"><p><span class="hl">${esc(C.name)}</span>, ${esc(C.role.toLowerCase())}. ${esc(C.school)}.</p>
        <p class="dim">More: ${cmd("cd aboutme")}</p></div>`;
    },

    open(args) {
      const key = (args[0] || "").toLowerCase();
      if (!LINKS[key]) return `usage: open ${Object.keys(LINKS).map((k) => cmd(`open ${k}`, k)).join(" | ")}`;
      if (key === "email") window.location.href = LINKS.email;
      else window.open(LINKS[key], "_blank", "noopener");
      return `<span class="dim">opening ${key}...</span>`;
    },

    history() {
      return cmdHistory.map((h, i) => `<div><span class="dim">${String(i + 1).padStart(3)}</span>  ${esc(h)}</div>`).join("");
    },

    clear() {
      output.innerHTML = "";
      return null;
    },

    gui() {
      window.location.href = "classic.html";
      return `<span class="dim">switching to classic view...</span>`;
    },

    sudo() {
      return `<span class="err">guest is not in the sudoers file. This incident will be reported.</span>`;
    },
  };
  handlers.exit = handlers.gui;
  handlers.dir = handlers.ls;
  handlers.cls = handlers.clear;

  function run(raw) {
    const line = raw.trim();
    const echo = `<div class="echo">${promptHTML()} ${esc(raw)}</div>`;

    if (!line) {
      scrollAfter(print(echo));
      return;
    }
    cmdHistory.push(line);
    histIdx = cmdHistory.length;

    const [name, ...rest] = line.split(/\s+/);
    // Flags like -l or -la are accepted and ignored, so `ls -la` works.
    // A lone "-" is an argument (cd -), not a flag.
    const args = rest.filter((a) => !/^-\w/.test(a));
    const fn = handlers[name.toLowerCase()];

    let result;
    if (fn) result = fn(args);
    else if (resolve(name)?.type === "dir") result = handlers.cd([name]); // typing "projects" alone enters it
    else result = `<span class="err">command not found: ${esc(name)}</span> <span class="dim">Type</span> ${cmd("help")}`;

    if (result === null) return; // clear
    scrollAfter(print(echo + (result ? `<div>${result}</div>` : "")));
  }

  // ==========================================================================
  // Input handling
  // ==========================================================================
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    input.value = "";
    run(v);
    if (!finePointer) input.blur();
  });

  function complete() {
    const val = input.value;
    const parts = val.split(/\s+/);
    const last = parts[parts.length - 1];
    let candidates;

    if (parts.length === 1) {
      candidates = [...Object.keys(COMMANDS), ...DIRS];
    } else {
      const slash = last.lastIndexOf("/");
      const base = slash >= 0 ? last.slice(0, slash + 1) : "";
      const r = base ? resolve(base) : cwd ? { type: "dir", dir: cwd } : { type: "root" };
      const names =
        r?.type === "root" ? DIRS.map((d) => d + "/") : r?.type === "dir" ? Object.keys(FS[r.dir].files) : [];
      candidates = names.map((n) => base + n);
    }

    const matches = candidates.filter((c) => c.startsWith(last));
    if (matches.length === 1) {
      parts[parts.length - 1] = matches[0];
      input.value = parts.join(" ") + (matches[0].endsWith("/") ? "" : " ");
    } else if (matches.length > 1) {
      // extend to the longest common prefix, and show the options
      let prefix = matches[0];
      for (const m of matches) while (!m.startsWith(prefix)) prefix = prefix.slice(0, -1);
      parts[parts.length - 1] = prefix;
      input.value = parts.join(" ");
      const opts = matches.map((m) => `<span>${esc(m)}</span>`).join("");
      scrollAfter(print(`<div class="echo">${promptHTML()} ${esc(val)}</div><div class="ls">${opts}</div>`));
    }
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      complete();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (histIdx > 0) input.value = cmdHistory[--histIdx];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      histIdx = Math.min(cmdHistory.length, histIdx + 1);
      input.value = cmdHistory[histIdx] || "";
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      handlers.clear();
    } else if (e.key.toLowerCase() === "c" && e.ctrlKey && !window.getSelection().toString()) {
      e.preventDefault();
      print(`<div class="echo">${promptHTML()} ${esc(input.value)}^C</div>`);
      input.value = "";
      scrollAfter();
    }
  });

  // Clickable commands, in the output and the sidebar
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button.cmd");
    if (!b) return;
    run(b.dataset.cmd);
    settle();
  });

  // Clicking empty space in the terminal focuses the input (mouse only, and not while selecting text)
  screen.addEventListener("mouseup", (e) => {
    if (!finePointer || e.target.closest("a, button") || window.getSelection().toString()) return;
    input.focus({ preventScroll: true });
  });

  // ==========================================================================
  // Boot
  // ==========================================================================
  const bootLines = [
    `<span class="dim">[ ok ]</span> mounting ${ROOT}`,
    `<span class="dim">[ ok ]</span> loading profile`,
    `<span class="dim">[ ok ]</span> secure connection established`,
  ];

  const welcome = () => `
    <div class="dim">Last login: ${new Date().toDateString()} on ttys001</div>
    <div class="welcome">Welcome to <span class="hl">coopersizemore</span>.</div>
    <div>Type ${cmd("help")} to get started, or click anything green.
      Try ${cmd("ls")}, ${cmd("cd projects")}, or ${cmd("cd experience")}.</div>
    <div class="classic-hint"><span class="dim">Not a terminal person?</span> <a href="classic.html">Switch to the classic view</a> <span class="dim">for the same content as a regular website.</span></div>`;

  const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

  async function boot() {
    renderPrompt();
    form.hidden = true;
    for (const l of bootLines) {
      output.insertAdjacentHTML("beforeend", `<div aria-hidden="true">${l}</div>`);
      await sleep(260);
    }
    await sleep(200);
    print(`<div class="boot-end">${welcome()}</div>`);
    form.hidden = false;
    if (finePointer) input.focus({ preventScroll: true });

    // Deep link: /#projects
    const hash = location.hash.slice(1).toLowerCase();
    if (FS[hash]) run(`cd ${hash}`);
  }

  boot();
})();
