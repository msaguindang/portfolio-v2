(function () {
  "use strict";

  const W = 18;
  const MATRIX_CHARS = "ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘ012789Z";
  const GLITCH_CHARS = "█▓▒░╳╱╲¥£€$#@!?&%~*";
  const GLITCH_COLORS = [
    "rgb(125, 207, 200)",
    "rgb(187, 154, 247)",
    "rgb(122, 162, 247)",
    "rgb(224, 175, 104)"
  ];

  const THINKING_QUOTES = [
    "Running system diagnostics.",
    "Decrypting data streams.",
    "Establishing comm-link.",
    "Harmonizing psionic matrix.",
    "Calibrating void energies.",
    "Sensors are optimal.",
    "Protocols aligned.",
    "Receiving transmission.",
    "Synthesizing essence.",
    "Extrapolating strings.",
    "Scanning for targets.",
    "Chronometrics steady."
  ];

  const ACTION_QUOTES = [
    "Vector locked in.",
    "Target designated.",
    "Locking in coordinates.",
    "Consider it done.",
    "Setting course.",
    "Channel open."
  ];

  const ASCII_EMBLEM = [
    "  ▄▄   ▄▄   ▄▄▄▄  ",
    "  ███▄███  ██▀▀▀  ",
    "  ██▀█▀██  ▀████▄ ",
    "  ██   ██     ▀██ ",
    "  ▀▀   ▀▀  ▀▀▀▀▀  ",
    "  ──────────────  ",
    "  SYS // PORTFOLIO",
    "  NODE · AI · IOT "
  ].join("\n");

  const FETCH_ROWS = [
    { key: "Role", val: "Full-Stack AI Engineer & Technical Lead" },
    { key: "Exp", val: "10 years (NTV360 · Click Dealer · Webforest)" },
    { key: "Scale", val: "~7,000 live Linux screens · 4 US time zones" },
    { key: "Stack", val: "TypeScript, Node/NestJS, C#/.NET 8, Angular, AWS" },
    { key: "AI", val: "Production LLM sentries · Multi-agent harnesses" },
    { key: "Edu", val: "BSIT Database Systems · MSU-IIT" },
    { key: "Status", val: "Available for roles & technical consultation", tone: "green" }
  ];

  const FETCH_LINKS = [
    { label: "Resume", href: "resume.html" },
    { label: "Projects", href: "projects.html" },
    { label: "GitHub ↗", href: "https://github.com/msaguindang", external: true },
    { label: "LinkedIn ↗", href: "https://linkedin.com/in/msaguindang", external: true },
    { label: "ping@mikoo.dev", href: "mailto:ping@mikoo.dev" }
  ];

  const SWATCHES = [
    "#1b1f27",
    "#ff6b1a",
    "#ff8c42",
    "#67d3ff",
    "#7ae5a8",
    "#bb9af7",
    "#7aa2f7",
    "#ededeb"
  ];

  const TOPICS = [
    {
      cmd: "whoami",
      question: "Who is Mikoo Saguindang?",
      tag: "IDENTITY",
      tone: "accent",
      answer:
        "Mikoo Saguindang is a Full-Stack AI Engineer & Technical Lead with 10 years of experience shipping web platforms, distributed cloud APIs, offline-first mobile apps, and production LLM workflows. He currently leads a 4-engineer IoT team at NTV360 operating AWS-backed cloud services and ~7,000 live Linux screens across four US time zones.",
      links: [
        { label: "View Resume", href: "resume.html" },
        { label: "LinkedIn ↗", href: "https://linkedin.com/in/msaguindang", external: true }
      ],
      keywords: ["who", "whoami", "about", "bio", "intro", "mikoo", "summary", "profile", "lead", "man", "background"]
    },
    {
      cmd: "scale",
      question: "What systems has he scaled in production?",
      tag: "SCALE",
      tone: "cyan",
      answer:
        "At NTV360, he architected real-time Socket.IO command channels, local SQLite telemetry batching, staged remote rollouts with automatic rollback, and AWS SQS/Lambda/RDS read-replica offloading powering ~7,000 Raspberry Pi endpoints. Previously at Webforest Digital, he scaled an offline-first retail POS from 4 pilot stores to multi-region branches across Luzon and Visayas and cut heavy database query latency by ~60%.",
      links: [
        { label: "IoT Fleet Case Study", href: "projects.html#iot-signage" },
        { label: "Offline POS Case Study", href: "projects.html#retail-pos-sync" },
        { label: "DB Bottleneck Gist ↗", href: "https://gist.github.com/msaguindang/ef1329ac87d16d59b54bef38ddacf048", external: true }
      ],
      keywords: ["scale", "7000", "7,000", "fleet", "screens", "iot", "raspberry", "offline", "pos", "sqlite", "rollout", "update", "deploy", "latency", "database", "bottleneck", "telemetry"]
    },
    {
      cmd: "stack",
      question: "What is his primary technical stack?",
      tag: "STACK",
      tone: "green",
      answer:
        "Core stack: TypeScript & Node.js (NestJS), C#/.NET 8, Angular, Ionic, PostgreSQL, MySQL, SQLite, IBM DB2, Socket.IO, and AWS (Lambda, SQS, RDS, S3, EC2, API Gateway), plus Docker, NGINX, PM2, and Linux CI/CD. Also works with React and leads architecture and code review across Go, C, and Python edge services.",
      links: [
        { label: "Full Skills on Resume", href: "resume.html" },
        { label: "Edge Batching Gist ↗", href: "https://gist.github.com/msaguindang/5e3e035af31bd3edb669e83d51e4e225", external: true }
      ],
      keywords: ["stack", "tech", "skills", "languages", "framework", "node", "typescript", "nestjs", "angular", "dotnet", ".net", "c#", "aws", "postgres", "postgresql", "mysql", "docker", "linux", "react", "python", "go", "laravel", "php", "ionic", "socket"]
    },
    {
      cmd: "ai",
      question: "How does he use AI in production engineering?",
      tag: "AI SYSTEMS",
      tone: "accent",
      answer:
        "Two production tracks: (1) LLM-assisted fault-detection sentries that continuously inspect live IoT screen captures and device logs to catch rendering and playback failures before customers report them; and (2) quality-gated multi-agent workflows across Claude Code, Codex, Antigravity (Agy), and pi.dev that separate planning, implementation, and independent review behind automated checks.",
      links: [
        { label: "AI Workflows Case Study", href: "projects.html#ai-workflows-automation" },
        { label: "Multi-Agent Harness Gist ↗", href: "https://gist.github.com/msaguindang/cc81856706eac45240961ca931aabfb7", external: true }
      ],
      keywords: ["ai", "llm", "agent", "agents", "multi-agent", "claude", "codex", "openai", "sentry", "sentries", "harness", "automation", "workflow", "workflows", "prompt", "antigravity"]
    },
    {
      cmd: "projects",
      question: "Where can I inspect his projects, code, and write-ups?",
      tag: "PROOF",
      tone: "cyan",
      answer:
        "Four NDA-safe production case studies with live dashboard screens live on the Selected Projects page: Digital Signage IoT Fleet Platform (NTV360), Automotive Dealership & Finance Platform (Click Dealer Ltd.), Offline-First Multi-Branch Retail POS (Webforest Digital), and AI Engineering Harness & Business Automation. Public code includes bank-email-reimbursement-logger on GitHub plus five architecture deep-dive gists.",
      links: [
        { label: "All Case Studies", href: "projects.html" },
        { label: "GitHub ↗", href: "https://github.com/msaguindang", external: true },
        { label: "5 Tech Gists ↗", href: "https://gist.github.com/msaguindang", external: true }
      ],
      keywords: ["project", "projects", "code", "github", "gist", "gists", "repo", "repos", "portfolio", "work", "built", "demo", "samples", "case", "studies", "ls"]
    },
    {
      cmd: "experience",
      question: "What is his career history and education?",
      tag: "TIMELINE",
      tone: "green",
      answer:
        "10 years across distributed teams: NTV360 (Jan 2021–Present: Software Engineer → Senior → IoT Tech Lead), Click Dealer Ltd. (2020: Remote Angular Frontend Developer for UK car dealerships), Webforest Digital Solutions (2016–2020: Web → Full-Stack → Senior Engineer), plus earlier remote web roles. Education: BS in Information Technology (Major in Database Systems), Mindanao State University – Iligan Institute of Technology (2012–2016).",
      links: [
        { label: "Web Resume", href: "resume.html" },
        { label: "Download ATS PDF ↗", href: "Mikoo-Saguindang-Resume-Full-Stack-AI.pdf", external: true }
      ],
      keywords: ["experience", "career", "history", "resume", "cv", "companies", "ntv360", "click", "dealer", "webforest", "education", "degree", "school", "university", "years", "timeline"]
    },
    {
      cmd: "availability",
      question: "Is he available for roles or technical consultation?",
      tag: "STATUS",
      tone: "green",
      answer:
        "Yes—available for hands-on full-stack, AI engineering, or technical leadership roles as well as focused architecture and systems consulting. Experienced collaborating asynchronously across US and UK time zones. Reach out directly at ping@mikoo.dev with your role or project scope.",
      links: [
        { label: "Email ping@mikoo.dev", href: "mailto:ping@mikoo.dev" },
        { label: "LinkedIn ↗", href: "https://linkedin.com/in/msaguindang", external: true }
      ],
      keywords: ["available", "availability", "hire", "hiring", "consult", "consulting", "consultation", "freelance", "role", "job", "remote", "timezone", "open", "contract", "book"]
    },
    {
      cmd: "contact",
      question: "How can I contact Mikoo Saguindang?",
      tag: "CONTACT",
      tone: "accent",
      answer:
        "Direct email: ping@mikoo.dev. You can also connect on LinkedIn (linkedin.com/in/msaguindang), inspect public work on GitHub (github.com/msaguindang), or grab the printable ATS resume PDF.",
      links: [
        { label: "ping@mikoo.dev", href: "mailto:ping@mikoo.dev" },
        { label: "Copy Email", action: "copy-email" },
        { label: "LinkedIn ↗", href: "https://linkedin.com/in/msaguindang", external: true },
        { label: "GitHub ↗", href: "https://github.com/msaguindang", external: true }
      ],
      keywords: ["contact", "email", "mail", "reach", "linkedin", "message", "ping", "connect", "links"]
    }
  ];

  const COMMAND_NAMES = TOPICS.map(t => t.cmd).concat(["fastfetch", "neofetch", "help", "clear"]);

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function pickRandom(list, prev) {
    if (list.length <= 1) return list[0];
    let candidate = list[Math.floor(Math.random() * list.length)];
    if (candidate === prev) {
      candidate = list[(list.indexOf(prev) + 1) % list.length];
    }
    return candidate;
  }

  function matchInput(raw) {
    const cleaned = raw.trim().toLowerCase().replace(/^(\$|ask|\/)\s+/, "");
    if (!cleaned) return { type: "empty" };
    if (cleaned === "clear" || cleaned === "cls" || cleaned === "reset") return { type: "clear" };
    if (cleaned === "fastfetch" || cleaned === "neofetch" || cleaned === "fetch" || cleaned === "sysinfo") {
      return { type: "fetch" };
    }
    if (cleaned === "help" || cleaned === "?" || cleaned === "commands" || cleaned === "menu") return { type: "help" };

    const exact = TOPICS.find(t => t.cmd === cleaned);
    if (exact) return { type: "topic", topic: exact };

    const tokens = cleaned.replace(/[^a-z0-9#+.]+/g, " ").trim().split(/\s+/).filter(Boolean);
    let best = null;
    let bestScore = 0;

    for (const topic of TOPICS) {
      let score = 0;
      for (const kw of topic.keywords) {
        if (cleaned.includes(kw)) score += kw.length >= 5 ? 3 : 2;
        if (tokens.includes(kw)) score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        best = topic;
      }
    }

    if (best && bestScore >= 2) {
      return { type: "topic", topic: best };
    }

    return { type: "fallback", query: raw.trim() };
  }

  function createLinkRow(links) {
    if (!links || !links.length) return null;
    const row = document.createElement("div");
    row.className = "term-links";

    const prefix = document.createElement("span");
    prefix.className = "term-links-prefix";
    prefix.setAttribute("aria-hidden", "true");
    prefix.textContent = "→";
    row.appendChild(prefix);

    links.forEach((item, idx) => {
      if (idx > 0) {
        const sep = document.createElement("span");
        sep.className = "term-link-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        row.appendChild(sep);
      }

      if (item.action === "copy-email") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "term-link";
        btn.textContent = item.label;
        btn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText("ping@mikoo.dev");
            btn.textContent = "Copied ping@mikoo.dev ✓";
            setTimeout(() => { btn.textContent = item.label; }, 1800);
          } catch (_) {
            btn.textContent = "ping@mikoo.dev";
          }
        });
        row.appendChild(btn);
        return;
      }

      const a = document.createElement("a");
      a.className = "term-link";
      a.href = item.href;
      a.textContent = item.label;
      if (item.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      row.appendChild(a);
    });

    return row;
  }

  function buildFastfetchBlock(withCommandEcho) {
    const wrap = document.createElement("div");
    wrap.className = "term-entry term-fetch-entry";

    if (withCommandEcho) {
      const cmdLine = document.createElement("div");
      cmdLine.className = "term-cmd-line";
      const p = document.createElement("span");
      p.className = "term-prompt";
      p.textContent = "mikoo@portfolio:~$";
      const echo = document.createElement("span");
      echo.className = "term-input-echo";
      echo.textContent = "fastfetch --resume";
      cmdLine.appendChild(p);
      cmdLine.appendChild(echo);
      wrap.appendChild(cmdLine);
    }

    const grid = document.createElement("div");
    grid.className = "term-fetch";

    const art = document.createElement("pre");
    art.className = "term-fetch-art";
    art.setAttribute("aria-hidden", "true");
    art.textContent = ASCII_EMBLEM;
    grid.appendChild(art);

    const specs = document.createElement("div");
    specs.className = "term-fetch-specs";

    const head = document.createElement("div");
    head.className = "term-fetch-head";
    const userSpan = document.createElement("span");
    userSpan.className = "term-fetch-user";
    userSpan.textContent = "mikoo";
    const atSpan = document.createElement("span");
    atSpan.className = "term-fetch-at";
    atSpan.textContent = "@";
    const hostSpan = document.createElement("span");
    hostSpan.className = "term-fetch-host";
    hostSpan.textContent = "mikoo.dev";
    head.appendChild(userSpan);
    head.appendChild(atSpan);
    head.appendChild(hostSpan);
    specs.appendChild(head);

    const rule = document.createElement("div");
    rule.className = "term-fetch-rule";
    rule.setAttribute("aria-hidden", "true");
    rule.textContent = "───────────────";
    specs.appendChild(rule);

    FETCH_ROWS.forEach(r => {
      const line = document.createElement("div");
      line.className = "term-fetch-row";
      const k = document.createElement("span");
      k.className = "term-fetch-key";
      k.textContent = r.key;
      const v = document.createElement("span");
      v.className = "term-fetch-val" + (r.tone ? " is-" + r.tone : "");
      v.textContent = r.val;
      line.appendChild(k);
      line.appendChild(v);
      specs.appendChild(line);
    });

    const linkRow = document.createElement("div");
    linkRow.className = "term-fetch-row";
    const lkKey = document.createElement("span");
    lkKey.className = "term-fetch-key";
    lkKey.textContent = "Links";
    const lkVal = document.createElement("span");
    lkVal.className = "term-fetch-val term-fetch-links";
    FETCH_LINKS.forEach((item, idx) => {
      if (idx > 0) {
        const sep = document.createElement("span");
        sep.className = "term-link-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        lkVal.appendChild(sep);
      }
      const a = document.createElement("a");
      a.className = "term-link";
      a.href = item.href;
      a.textContent = item.label;
      if (item.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      lkVal.appendChild(a);
    });
    linkRow.appendChild(lkKey);
    linkRow.appendChild(lkVal);
    specs.appendChild(linkRow);

    const palette = document.createElement("div");
    palette.className = "term-fetch-palette";
    palette.setAttribute("aria-hidden", "true");
    SWATCHES.forEach(hex => {
      const sw = document.createElement("span");
      sw.style.background = hex;
      palette.appendChild(sw);
    });
    specs.appendChild(palette);

    const hint = document.createElement("p");
    hint.className = "term-fetch-hint";
    hint.textContent = "Ask a question below, tap a quick command above, or run 'help'.";
    specs.appendChild(hint);

    grid.appendChild(specs);
    wrap.appendChild(grid);
    return wrap;
  }

  function renderMatrixGlyphs(container, frameIndex) {
    container.textContent = "";
    for (let i = 0; i < W; i++) {
      const span = document.createElement("span");
      span.textContent = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
      const intensity = (i - frameIndex + 60) % (W / 2);
      if (intensity < 1) span.style.color = "rgb(0, 255, 0)";
      else if (intensity < 3) span.style.color = "rgb(0, 160, 0)";
      else span.style.color = "rgb(0, 80, 0)";
      container.appendChild(span);
    }
  }

  function renderGlitchGlyphs(container) {
    container.textContent = "";
    for (let i = 0; i < W; i++) {
      const span = document.createElement("span");
      span.textContent = GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
      span.style.color = GLITCH_COLORS[Math.floor(Math.random() * GLITCH_COLORS.length)];
      container.appendChild(span);
    }
  }

  function mount(rootEl, opts) {
    if (!rootEl || rootEl.dataset.termMounted === "true") return null;
    rootEl.dataset.termMounted = "true";

    const options = opts || {};
    const logEl = rootEl.querySelector("[data-term-log]");
    const formEl = rootEl.querySelector("[data-term-form]");
    const inputEl = rootEl.querySelector("[data-term-input]");
    const chipEls = Array.from(rootEl.querySelectorAll("[data-term-cmd]"));

    const history = [];
    let histIdx = -1;
    let lastThinkQuote = "";
    let lastActionQuote = "";
    let activeJob = null;

    function scrollBottom() {
      if (logEl) logEl.scrollTop = logEl.scrollHeight;
    }

    function finishActiveJobImmediately() {
      if (!activeJob) return;
      activeJob.finishNow();
      activeJob = null;
    }

    function appendAnimatedResponse(promptText, tagText, tone, bodyText, links) {
      finishActiveJobImmediately();

      const entry = document.createElement("div");
      entry.className = "term-entry is-dynamic";

      const cmdLine = document.createElement("div");
      cmdLine.className = "term-cmd-line";
      const promptSpan = document.createElement("span");
      promptSpan.className = "term-prompt";
      promptSpan.textContent = "mikoo@portfolio:~$";
      const inputSpan = document.createElement("span");
      inputSpan.className = "term-input-echo";
      inputSpan.textContent = promptText;
      cmdLine.appendChild(promptSpan);
      cmdLine.appendChild(inputSpan);
      entry.appendChild(cmdLine);

      // Cyber-loader thinking container
      const loaderRow = document.createElement("div");
      loaderRow.className = "term-cyber-loader";
      loaderRow.setAttribute("aria-live", "off");
      const glyphBar = document.createElement("span");
      glyphBar.className = "term-cyber-glyphs";
      const statusMsg = document.createElement("span");
      statusMsg.className = "term-cyber-msg";
      loaderRow.appendChild(glyphBar);
      loaderRow.appendChild(statusMsg);
      entry.appendChild(loaderRow);

      // Response container (hidden until cyber-loader completes)
      const out = document.createElement("div");
      out.className = "term-response";
      out.hidden = true;

      if (tagText) {
        const badge = document.createElement("span");
        badge.className = "term-tag" + (tone ? " " + tone : "");
        badge.textContent = tagText;
        out.appendChild(badge);
      }

      const p = document.createElement("p");
      p.className = "term-answer";
      const textNode = document.createTextNode("");
      const cursorSpan = document.createElement("span");
      cursorSpan.className = "term-cursor";
      cursorSpan.setAttribute("aria-hidden", "true");
      cursorSpan.textContent = "█";
      p.appendChild(textNode);
      p.appendChild(cursorSpan);
      out.appendChild(p);

      const linkRow = createLinkRow(links);
      if (linkRow) {
        linkRow.hidden = true;
        out.appendChild(linkRow);
      }

      entry.appendChild(out);
      logEl.appendChild(entry);
      scrollBottom();

      const timers = [];
      let done = false;

      function clearAllTimers() {
        timers.forEach(t => {
          clearInterval(t);
          clearTimeout(t);
        });
        timers.length = 0;
      }

      function revealComplete() {
        if (done) return;
        done = true;
        clearAllTimers();
        loaderRow.remove();
        out.hidden = false;
        textNode.nodeValue = bodyText;
        cursorSpan.remove();
        if (linkRow) linkRow.hidden = false;
        if (activeJob && activeJob.finishNow === revealComplete) activeJob = null;
        scrollBottom();
      }

      activeJob = { finishNow: revealComplete };

      if (prefersReducedMotion()) {
        renderMatrixGlyphs(glyphBar, 0);
        statusMsg.textContent = "Running system diagnostics.";
        timers.push(setTimeout(revealComplete, 160));
        return;
      }

      // Phase 1: Matrix Rain + Thinking Quote (like pi.dev cyber-loader)
      const thinkQuote = pickRandom(THINKING_QUOTES, lastThinkQuote);
      lastThinkQuote = thinkQuote;
      const actionQuote = pickRandom(ACTION_QUOTES, lastActionQuote);
      lastActionQuote = actionQuote;

      let phase = "matrix";
      let frameIdx = 0;
      let msgIdx = 0;
      let activeQuote = thinkQuote;

      renderMatrixGlyphs(glyphBar, 0);
      statusMsg.textContent = activeQuote.slice(0, 1) + "█";

      const glyphTimer = setInterval(() => {
        if (done) return;
        frameIdx++;
        if (phase === "matrix") renderMatrixGlyphs(glyphBar, frameIdx);
        else renderGlitchGlyphs(glyphBar);
      }, 95);
      timers.push(glyphTimer);

      const quoteTimer = setInterval(() => {
        if (done) return;
        if (msgIdx < activeQuote.length) {
          msgIdx = Math.min(activeQuote.length, msgIdx + 1);
          const cur = msgIdx % 2 === 0 ? "█" : "░";
          statusMsg.textContent = activeQuote.slice(0, msgIdx) + (msgIdx < activeQuote.length ? cur : "");
        }
      }, 52);
      timers.push(quoteTimer);

      // Phase 2: Switch to Tokyo Night Glitch + Action Quote
      const glitchTimeout = setTimeout(() => {
        if (done) return;
        phase = "glitch";
        activeQuote = actionQuote;
        msgIdx = 0;
        renderGlitchGlyphs(glyphBar);
        statusMsg.textContent = activeQuote.slice(0, 1) + "█";
      }, 1150);
      timers.push(glitchTimeout);

      // Phase 3: Stream response with typewriter effect
      const typeStartTimeout = setTimeout(() => {
        if (done) return;
        clearAllTimers();
        loaderRow.remove();
        out.hidden = false;

        let pos = 0;
        let tick = 0;
        const step = bodyText.length > 260 ? 2 : 1;

        const typeTimer = setInterval(() => {
          if (done) return;
          pos = Math.min(bodyText.length, pos + step);
          tick++;
          textNode.nodeValue = bodyText.slice(0, pos);
          cursorSpan.textContent = tick % 2 === 0 ? "█" : "░";
          scrollBottom();
          if (pos >= bodyText.length) {
            revealComplete();
          }
        }, 26);
        timers.push(typeTimer);
      }, 1950);
      timers.push(typeStartTimeout);
    }

    function runCommand(rawInput) {
      const text = rawInput.trim();
      if (!text) return;
      history.push(text);
      histIdx = history.length;

      const res = matchInput(text);

      if (res.type === "clear") {
        finishActiveJobImmediately();
        logEl.innerHTML = "";
        logEl.appendChild(buildFastfetchBlock(false));
        scrollBottom();
        return;
      }

      if (res.type === "fetch") {
        finishActiveJobImmediately();
        logEl.appendChild(buildFastfetchBlock(true));
        scrollBottom();
        return;
      }

      if (res.type === "help") {
        appendAnimatedResponse(
          text,
          "COMMANDS",
          "cyan",
          "Available commands: fastfetch · whoami · scale · stack · ai · projects · experience · availability · contact · clear. You can also ask plain questions like \"what is your AWS experience?\" or \"are you open to consulting?\"",
          []
        );
        return;
      }

      if (res.type === "topic") {
        const t = res.topic;
        const echo = text.toLowerCase() === t.cmd ? `ask ${t.cmd}  # ${t.question}` : text;
        appendAnimatedResponse(echo, t.tag, t.tone, t.answer, t.links);
        return;
      }

      appendAnimatedResponse(
        text,
        "NOT INDEXED",
        "accent",
        "That specific detail isn't in this static brief. For custom project scope, consulting inquiries, or questions outside the portfolio summary, email ping@mikoo.dev directly—or run 'help' to see indexed topics.",
        [
          { label: "Email ping@mikoo.dev", href: "mailto:ping@mikoo.dev" },
          { label: "View Resume", href: "resume.html" }
        ]
      );
    }

    if (options.seedFastfetch && logEl && !logEl.children.length) {
      logEl.appendChild(buildFastfetchBlock(false));
    }

    chipEls.forEach(btn => {
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-term-cmd");
        if (cmd) runCommand(cmd);
        if (inputEl && window.innerWidth > 680) inputEl.focus();
      });
    });

    if (formEl && inputEl) {
      formEl.addEventListener("submit", e => {
        e.preventDefault();
        const val = inputEl.value;
        inputEl.value = "";
        runCommand(val);
      });

      inputEl.addEventListener("keydown", e => {
        e.stopPropagation();
        if (e.key === "ArrowUp") {
          if (!history.length) return;
          e.preventDefault();
          histIdx = Math.max(0, histIdx - 1);
          inputEl.value = history[histIdx] || "";
        } else if (e.key === "ArrowDown") {
          if (!history.length) return;
          e.preventDefault();
          histIdx = Math.min(history.length, histIdx + 1);
          inputEl.value = history[histIdx] || "";
        } else if (e.key === "Tab") {
          const val = inputEl.value.trim().toLowerCase();
          if (!val) return;
          const hit = COMMAND_NAMES.find(c => c.startsWith(val));
          if (hit) {
            e.preventDefault();
            inputEl.value = hit;
          }
        }
      });
    }

    return { runCommand, focus: () => inputEl && inputEl.focus() };
  }

  window.AskMikooTerminal = { mount, TOPICS };
})();
