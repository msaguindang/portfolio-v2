(function () {
  "use strict";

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

  const COMMAND_NAMES = TOPICS.map(t => t.cmd).concat(["help", "clear"]);

  function matchInput(raw) {
    const cleaned = raw.trim().toLowerCase().replace(/^(\$|ask|\/)\s+/, "");
    if (!cleaned) return { type: "empty" };
    if (cleaned === "clear" || cleaned === "cls" || cleaned === "reset") return { type: "clear" };
    if (cleaned === "help" || cleaned === "?" || cleaned === "commands" || cleaned === "menu") return { type: "help" };

    // Exact command match
    const exact = TOPICS.find(t => t.cmd === cleaned);
    if (exact) return { type: "topic", topic: exact };

    // Token + phrase scoring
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
    links.forEach(item => {
      if (item.action === "copy-email") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "term-link-btn";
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
      a.className = "term-link-btn";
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

  function buildEntry(promptText, tagText, tone, bodyText, links) {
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

    const out = document.createElement("div");
    out.className = "term-response";

    if (tagText) {
      const badge = document.createElement("span");
      badge.className = "term-tag" + (tone ? " " + tone : "");
      badge.textContent = tagText;
      out.appendChild(badge);
    }

    const p = document.createElement("p");
    p.className = "term-answer";
    p.textContent = bodyText;
    out.appendChild(p);

    const linkRow = createLinkRow(links);
    if (linkRow) out.appendChild(linkRow);

    entry.appendChild(out);
    return entry;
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

    function scrollBottom() {
      if (logEl) logEl.scrollTop = logEl.scrollHeight;
    }

    function runCommand(rawInput) {
      const text = rawInput.trim();
      if (!text) return;
      history.push(text);
      histIdx = history.length;

      const res = matchInput(text);

      if (res.type === "clear") {
        logEl.innerHTML = "";
        logEl.appendChild(
          buildEntry(
            "clear",
            "READY",
            "green",
            "Terminal cleared. Type a question or click any quick command above (whoami, scale, stack, ai, projects, experience, availability, contact, help).",
            []
          )
        );
        scrollBottom();
        return;
      }

      if (res.type === "help") {
        logEl.appendChild(
          buildEntry(
            text,
            "COMMANDS",
            "cyan",
            "Available commands: whoami · scale · stack · ai · projects · experience · availability · contact · clear. You can also ask plain questions like \"what is your AWS experience?\" or \"are you open to consulting?\"",
            []
          )
        );
        scrollBottom();
        return;
      }

      if (res.type === "topic") {
        const t = res.topic;
        const echo = text.toLowerCase() === t.cmd ? `ask ${t.cmd}  # ${t.question}` : text;
        logEl.appendChild(buildEntry(echo, t.tag, t.tone, t.answer, t.links));
        scrollBottom();
        return;
      }

      logEl.appendChild(
        buildEntry(
          text,
          "NOT INDEXED",
          "accent",
          "That specific detail isn't in this static brief. For custom project scope, consulting inquiries, or questions outside the portfolio summary, email ping@mikoo.dev directly—or run 'help' to see indexed topics.",
          [
            { label: "Email ping@mikoo.dev", href: "mailto:ping@mikoo.dev" },
            { label: "View Resume", href: "resume.html" }
          ]
        )
      );
      scrollBottom();
    }

    if (options.seedWelcome && logEl && !logEl.children.length) {
      logEl.appendChild(
        buildEntry(
          "ask whoami",
          "IDENTITY",
          "accent",
          TOPICS[0].answer,
          TOPICS[0].links
        )
      );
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
