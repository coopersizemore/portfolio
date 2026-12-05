(() => {
  "use strict";

  // ==========================================================================
  // Content
  // ==========================================================================
  // Email is assembled at runtime so it never appears as plain text in the HTML,
  // which keeps it away from most spam scrapers.
  const EMAIL = ["coopergrayson04", "gmail.com"].join("@");

  const LINKS = {
    github: "https://github.com/coopersizemore",
    linkedin: "https://www.linkedin.com/in/cooper-sizemore/",
    resume: "resume.pdf",
    email: "mailto:" + EMAIL,
  };

  const ROOT = "/coopersizemore";

  const FS = {
    aboutme: {
      title: "about me",
      files: {
        "bio.txt": `
          <p>I'm a senior studying Computer Science (minor in Business) at <span class="hl">NC State</span>.
          My internships have mostly been on the backend: data pipelines, microservices, and the testing systems
          that keep them honest.</p>
          <p>Most recently at <span class="hl">Fidelity</span>, I built a framework that checks financial numbers
          stay consistent all the way from the backend services to the screen. Before that I shipped telemetry
          services at <span class="hl">Chesapeake Technology</span>.</p>
          <p>Outside of work I spend a lot of time building community. I revived NC State's ACM chapter,
          helped launch a hackathon, and TA Data Structures &amp; Algorithms.</p>`,
        "skills.json": `
          <div class="item">
            <div class="kv">
              <span class="dim">languages</span><span>Python, Java, JavaScript, SQL, C, HTML/CSS</span>
              <span class="dim">frameworks</span><span>React, FastAPI, Spring Boot, Node.js, PyTorch, Cypress, Cucumber</span>
              <span class="dim">infra</span><span>PostgreSQL, Docker, Kubernetes, Kafka, Redis, Ansible, Linux</span>
            </div>
          </div>`,
        "leadership.md": `
          <div class="item">
            <h3>President → Vice President <span class="hl">@ ACM, NC State</span></h3>
            <ul>
              <li>Rebuilt the chapter: 200+ members and 14 events in two semesters.</li>
              <li>Grew funding from $2.5K to $20K+ and the team from 5 officers to 50+ members.</li>
              <li>Launched WolfHacks 2026, a 24-hour hackathon with 200 attendees.</li>
            </ul>
          </div>
          <div class="item">
            <h3>Teaching Assistant <span class="hl">@ Data Structures &amp; Algorithms</span></h3>
            <ul><li>Supporting 158 students through algorithm analysis and implementation.</li></ul>
          </div>
          <div class="item">
            <h3>Also</h3>
            <p class="dim">HackNC State organizer · CS Student Ambassador · App Dev Club Flutter lead</p>
          </div>`,
      },
    },

    experience: {
      title: "experience",
      files: {
        "fidelity.log": `
          <div class="item">
            <h3>Software Engineering Intern <span class="hl">@ Fidelity Investments</span></h3>
            <div class="meta">Summer 2026 · Durham, NC</div>
            <ul>
              <li>Built an end-to-end integration testing framework that verifies financial calculations agree across backend services, APIs, and the rendered UI.</li>
              <li>The framework caught <span class="hl">7</span> production-impacting data discrepancies.</li>
              <li>Designed a config-driven validation engine (Strategy pattern), so new tests are mostly configuration.</li>
              <li>Cut suite runtime from <span class="hl">30+ min to 8 min</span> through caching and smarter execution.</li>
            </ul>
            <div class="stack">JavaScript · Cypress · Cucumber · Agentic AI</div>
          </div>`,
        "chesapeake.log": `
          <div class="item">
            <h3>Software Engineering Intern <span class="hl">@ Chesapeake Technology</span></h3>
            <div class="meta">Summer 2025 · Remote</div>
            <ul>
              <li>Shipped FastAPI microservices that turn device telemetry into customer reports, on PostgreSQL and Kubernetes.</li>
              <li>Reworked the Kafka message format, cutting event volume by <span class="hl">75%</span>.</li>
              <li>Designed the Postgres schemas and query layer behind the reporting APIs.</li>
              <li>Raised test coverage from <span class="hl">22% to 66%</span> with unit and integration tests.</li>
            </ul>
            <div class="stack">Python · FastAPI · PostgreSQL · Kafka · Kubernetes</div>
          </div>`,
        "ncstate-research.log": `
          <div class="item">
            <h3>AI Undergraduate Researcher <span class="hl">@ NC State</span></h3>
            <div class="meta">Spring 2025 · Raleigh, NC</div>
            <ul>
              <li>Benchmarked LLMs on redacting personal information from K-12 student essays.</li>
              <li>Compared prompting strategies and error patterns across models.</li>
            </ul>
            <div class="stack">Python · PyTorch · Hugging Face</div>
          </div>`,
      },
    },

    projects: {
      title: "projects",
      files: {
        "interview-arcade.md": `
          <div class="item">
            <h3>Interview Arcade <span class="hl">// 1st place overall, HackNC 2025</span></h3>
            <p>Mock technical interviews with a retro arcade look. Audio streams to the backend in chunks as you talk,
            Gemini scores your code and communication, and ElevenLabs reads the feedback back to you.</p>
            <div class="stack">React · FastAPI · Gemini API · ElevenLabs</div>
            <div class="links"><a href="https://github.com/coopersizemore/InterviewArcade" target="_blank" rel="noopener">github ↗</a></div>
          </div>`,
        "playls.md": `
          <div class="item">
            <h3>PlayLS <span class="hl">// in development</span></h3>
            <p>A lazy Susan for Spotify playlists. Songs come up for review a set number of days after being added;
            keep, skip, or cut them, and removals sync back to Spotify.</p>
            <div class="stack">React · FastAPI · SQLAlchemy · Supabase · Vercel</div>
            <div class="links"><a href="https://github.com/coopersizemore/playls" target="_blank" rel="noopener">github ↗</a></div>
          </div>`,
        "cafe-ordering.md": `
          <div class="item">
            <h3>Cafe Ordering System <span class="hl">// NC State</span></h3>
            <p>A full-stack cafe platform with customer and staff roles, authentication, and live order tracking.</p>
            <div class="stack">React · Spring Boot · Hibernate · MySQL</div>
          </div>`,
      },
    },

    contact: {
      title: "contact",
      files: {
        "links.txt": `
          <p>Hiring, building something interesting, or just want to swap notes? Reach out.</p>
          <div class="item">
            <div class="kv">
              <span class="dim">email</span><a href="${LINKS.email}">${EMAIL.replace("@", " [at] ")}</a>
              <span class="dim">github</span><a href="${LINKS.github}" target="_blank" rel="noopener">github.com/coopersizemore</a>
              <span class="dim">linkedin</span><a href="${LINKS.linkedin}" target="_blank" rel="noopener">linkedin.com/in/cooper-sizemore</a>
              <span class="dim">resume</span><a href="${LINKS.resume}" target="_blank" rel="noopener">resume.pdf</a>
            </div>
          </div>
          <p class="dim">Shortcut: ${cmd("open github")}, ${cmd("open linkedin")}, ${cmd("open resume")}, ${cmd("open email")}</p>`,
      },
    },
  };

  const DIRS = Object.keys(FS);

  const COMMANDS = {
    help: "show this list",
    ls: "list directory contents",
    cd: "change directory (cd projects, cd .., cd ~)",
    cat: "print a file (cat playls.md)",
    pwd: "print current directory",
    open: "open a link: github | linkedin | resume | email",
    whoami: "who is this guy?",
    history: "show command history",
    clear: "clear the screen (ctrl+l)",
    gui: "switch to the classic site",
  };

  // ==========================================================================
  // Helpers
  // ==========================================================================
  function cmd(c, label) {
    return `<span class="cmd" tabindex="0" role="button" data-cmd="${c}">${label || c}</span>`;
  }

  const esc = (s) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const $ = (id) => document.getElementById(id);
  const screen = $("screen");
  const output = $("output");
  const input = $("input");
  const form = $("form");
  const promptEl = $("prompt");
  const titleEl = document.querySelector(".term__title");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let cwd = null; // null = root, otherwise a key of FS
  const cmdHistory = [];
  let histIdx = 0;

  const pathOf = (dir) => (dir ? `~/${dir}` : "~");
  const promptHTML = () => `<span class="p">guest@coopersizemore:<span class="path">${pathOf(cwd)}</span>$</span>`;

  document.querySelectorAll("[data-email]").forEach((a) => (a.href = LINKS.email));

  const sideLinks = [...document.querySelectorAll(".side__nav [data-dir]")];

  function renderPrompt() {
    promptEl.innerHTML = promptHTML();
    titleEl.textContent = `guest@coopersizemore: ${pathOf(cwd)}`;
    sideLinks.forEach((el) => el.classList.toggle("is-active", el.dataset.dir === cwd));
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
    for (let i = 0; i < parts.length; i++) {
      const seg = parts[i].toLowerCase();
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
        if (!match) return null;
        file = match;
      }
    }

    if (file) return { type: "file", dir, name: file };
    if (dir) return { type: "dir", dir };
    return { type: "root" };
  }

  const pageHTML = (dir) =>
    `<div class="page"><h2>${FS[dir].title}</h2>${Object.values(FS[dir].files).join("")}</div>
     <div class="hint">${cmd("ls")} to list files · ${cmd("cd ..", "cd ..")} to go back · ${cmd("help")} for commands</div>`;

  const lsRoot = () =>
    `<div class="ls">${DIRS.map((d) => cmd(`cd ${d}`, `<span class="dir">${d}/</span>`)).join("")}</div>`;

  const lsDir = (dir) =>
    `<div class="ls">${Object.keys(FS[dir].files)
      .map((f) => cmd(`cat ${f}`, f))
      .join("")}</div>`;

  // ==========================================================================
  // Commands
  // ==========================================================================
  const handlers = {
    help() {
      const rows = Object.entries(COMMANDS)
        .map(([c, d]) => `${cmd(c)}<span class="dim">${d}</span>`)
        .join("");
      return `<div class="help">${rows}</div>
        <div class="hint">tip: tab autocompletes, ↑/↓ cycles history, and anything green is clickable.</div>`;
    },

    ls(args) {
      if (!args[0]) return cwd ? lsDir(cwd) : lsRoot();
      const r = resolve(args[0]);
      if (!r) return `<span class="err">ls: cannot access '${esc(args[0])}': No such file or directory</span>`;
      if (r.type === "root") return lsRoot();
      if (r.type === "dir") return lsDir(r.dir);
      return cmd(`cat ${r.dir === cwd ? r.name : `${r.dir}/${r.name}`}`, r.name);
    },

    cd(args) {
      const target = args[0] || "~";
      const r = resolve(target);
      if (!r) return `<span class="err">cd: no such file or directory: ${esc(target)}</span>`;
      if (r.type === "file") return `<span class="err">cd: not a directory: ${esc(target)}</span>`;
      cwd = r.type === "dir" ? r.dir : null;
      renderPrompt();
      window.history.replaceState(null, "", cwd ? `#${cwd}` : location.pathname);
      return cwd ? pageHTML(cwd) : "";
    },

    cat(args) {
      if (!args[0]) return `<span class="err">cat: missing file operand</span>`;
      const r = resolve(args[0]);
      if (!r) return `<span class="err">cat: ${esc(args[0])}: No such file or directory</span>`;
      if (r.type !== "file")
        return `<span class="err">cat: ${esc(args[0])}: Is a directory</span> <span class="dim">· try</span> ${cmd(
          `cd ${r.dir || "~"}`
        )}`;
      return `<div class="page">${FS[r.dir].files[r.name]}</div>`;
    },

    pwd() {
      return cwd ? `${ROOT}/${cwd}` : ROOT;
    },

    whoami() {
      return `<div class="page"><p><span class="hl">Cooper Sizemore</span>, software engineer and CS senior at NC State.
        Backend services, test infrastructure, and full-stack products.</p>
        <p class="dim">More: ${cmd("cd aboutme")}</p></div>`;
    },

    open(args) {
      const key = (args[0] || "").toLowerCase();
      if (!LINKS[key]) return `usage: open ${Object.keys(LINKS).map((k) => cmd(`open ${k}`, k)).join(" | ")}`;
      if (key === "email") window.location.href = LINKS.email;
      else window.open(LINKS[key], "_blank", "noopener");
      return `<span class="dim">opening ${key}…</span>`;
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
      return `<span class="dim">switching to classic view…</span>`;
    },

    sudo() {
      return `<span class="err">guest is not in the sudoers file. This incident will be reported.</span>`;
    },
  };
  handlers.exit = handlers.gui;
  handlers.dir = handlers.ls;
  handlers.cls = handlers.clear;

  function run(raw, { silent = false } = {}) {
    const line = raw.trim();
    const echo = `<div class="echo">${promptHTML()} ${esc(raw)}</div>`;

    if (!line) {
      if (!silent) scrollAfter(print(echo));
      return;
    }
    cmdHistory.push(line);
    histIdx = cmdHistory.length;

    const [name, ...args] = line.split(/\s+/);
    const fn = handlers[name.toLowerCase()];
    // "cd projects" style shortcut: typing a directory name alone enters it
    let result;
    if (fn) result = fn(args);
    else if (resolve(name)?.type === "dir") result = handlers.cd([name]);
    else result = `<span class="err">command not found: ${esc(name)}</span> <span class="dim">· type</span> ${cmd("help")}`;

    if (result === null) return; // clear
    const entry = print(silent ? result : echo + (result ? `<div>${result}</div>` : ""));
    scrollAfter(entry);
  }

  // ==========================================================================
  // Input handling
  // ==========================================================================
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    input.value = "";
    run(v);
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
      // extend to the longest common prefix, and show options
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

  // Clickable commands
  const fire = (target) => {
    const c = target.closest(".cmd");
    if (!c) return false;
    run(c.dataset.cmd);
    input.focus({ preventScroll: true });
    return true;
  };
  document.addEventListener("click", (e) => fire(e.target));
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && fire(e.target)) e.preventDefault();
  });

  // Click anywhere on the screen focuses the input (unless selecting text or clicking a link)
  screen.addEventListener("mouseup", (e) => {
    if (e.target.closest("a, .cmd") || window.getSelection().toString()) return;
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
    <div style="margin-top:10px">Welcome to <span class="hl">coopersizemore</span>.</div>
    <div>Type ${cmd("help")} to get started, or click anything green.
      Try ${cmd("ls")}, ${cmd("cd projects")}, or ${cmd("cd experience")}.</div>`;

  const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

  async function boot() {
    renderPrompt();
    form.style.visibility = "hidden";
    for (const l of bootLines) {
      output.insertAdjacentHTML("beforeend", `<div>${l}</div>`);
      await sleep(260);
    }
    await sleep(200);
    print(`<div style="margin-top:14px">${welcome()}</div>`);
    form.style.visibility = "";
    input.focus({ preventScroll: true });

    // Deep link: terminal.html#projects
    const hash = location.hash.slice(1).toLowerCase();
    if (FS[hash]) run(`cd ${hash}`);
  }

  boot();
})();
