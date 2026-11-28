window.PORTFOLIO_PROJECTS = [
  {
    id: "iot-signage",
    index: "01",
    category: "iot",
    categoryLabel: "IoT & Cloud Systems",
    privacy: "PRIVATE · NDA-SAFE",
    privacyTone: "amber",
    title: "Digital Signage IoT Fleet Platform",
    company: "NTV360 · IoT Tech Lead (4-Dev Team)",
    summary: "Web management dashboard, real-time device telemetry, and staged remote rollout system running across ~7,000 live screens.",
    problem: "Managing thousands of remote Linux signage players across four US time zones meant manual updates risked bricking screens, and constant per-device logging overloaded cloud databases.",
    built: "Architected real-time Socket.IO command channels, local SQLite buffering with compressed batch sync for reporting, automated AI fault sentries, and a verified build → backup → deploy → verify rollout flow.",
    outcome: "Reliable unattended updates with automatic rollback on faults, live fleet visibility across thousands of active hosts, and smooth content playback even during network dropouts.",
    stack: ["TypeScript", "Node.js", "Angular", "C# / .NET 8", "Socket.IO", "AWS", "SQLite"],
    previewFrame: "desktop",
    urlLabel: "fleet-dashboard · production overview",
    cover: "images/projects/curated/iot-fleet-dashboard.webp",
    screens: [
      {
        src: "images/projects/curated/iot-fleet-dashboard.webp",
        kind: "desktop",
        title: "Fleet Overview Dashboard",
        caption: "Live operations console tracking active hosts, assigned licenses, dealers, installations, and daily activity across the network."
      },
      {
        src: "images/projects/curated/iot-locator-map.webp",
        kind: "desktop",
        title: "US Device Locator Map",
        caption: "Geographic health view filtering online, pending, and offline screens across test dealer deployments."
      },
      {
        src: "images/projects/curated/iot-device-telemetry.webp",
        kind: "desktop",
        title: "Single-Device Telemetry & Screen Capture",
        caption: "Per-device diagnostics showing live screenshot history, connection speedtests, storage/RAM status, and remote recovery actions (sensitive fields redacted)."
      },
      {
        src: "images/projects/curated/iot-edge-console.webp",
        kind: "desktop",
        title: "Raspberry Pi Edge Runtime",
        caption: "On-device Linux process monitor and managed service lifecycle handling play-log batching, screenshot capture, and socket health checks."
      },
      {
        src: "images/projects/curated/iot-player-sync.webp",
        kind: "desktop",
        title: "Offline-Ready Player Asset Sync",
        caption: "Edge player pre-fetching videos, images, and feeds locally so screens continue playing uninterrupted when venue Wi-Fi drops."
      }
    ],
    links: [
      { label: "Resilient Fleet Updates Gist ↗", href: "https://gist.github.com/msaguindang/d2c68b64bd8d1aa805098c02e05c749f" },
      { label: "Edge Telemetry Batching Gist ↗", href: "https://gist.github.com/msaguindang/5e3e035af31bd3edb669e83d51e4e225" },
      { label: "DB Bottleneck Diagnosis Gist ↗", href: "https://gist.github.com/msaguindang/ef1329ac87d16d59b54bef38ddacf048" }
    ]
  },
  {
    id: "automotive-dealer",
    index: "02",
    category: "web",
    categoryLabel: "Web & Mobile Platform",
    privacy: "DEMO SHOWROOM",
    privacyTone: "cyan",
    title: "Automotive Dealership & Finance Platform",
    company: "Click Dealer Ltd. · Frontend Developer",
    summary: "Multi-step online vehicle buying experience, interactive PCP/HP finance calculator, and part-exchange flow for UK car dealerships.",
    problem: "Car buyers needed a fast, self-serve way to compare vehicles, value trade-ins, add warranty packages, and adjust monthly finance terms without waiting on dealership staff.",
    built: "Implemented responsive Angular interfaces and real-time API integrations covering vehicle selection, live monthly/cash pricing calculators, finance sliders, and mobile-friendly checkout flows.",
    outcome: "Consistent desktop and mobile buyer journey with instant payment recalculation across mileage, deposit, and contract length.",
    stack: ["Angular", "TypeScript", "REST APIs", "Responsive UI"],
    previewFrame: "desktop",
    urlLabel: "dealer-platform · finance & checkout",
    cover: "images/projects/curated/dealer-finance.webp",
    screens: [
      {
        src: "images/projects/curated/dealer-finance.webp",
        kind: "desktop",
        title: "Interactive Finance Calculator",
        caption: "Live mileage, cash deposit, and agreement-length sliders dynamically updating PCP and HP monthly payment quotes."
      },
      {
        src: "images/projects/curated/dealer-customise.webp",
        kind: "desktop",
        title: "Deal Customizer & Protection Add-Ons",
        caption: "Interactive package selection (GAP, paint protection, service plan, warranty) recalculating deposit and monthly totals in real time."
      },
      {
        src: "images/projects/curated/dealer-landing.webp",
        kind: "desktop",
        title: "Vehicle Selection & Showroom Step",
        caption: "Multi-step guided buyer wizard with vehicle gallery and instant progression into part exchange and financing."
      },
      {
        src: "images/projects/curated/dealer-part-exchange.webp",
        kind: "desktop",
        title: "Part Exchange Valuation Flow",
        caption: "Guided trade-in workflow allowing buyers to apply an existing vehicle valuation toward their deposit."
      },
      {
        src: "images/projects/curated/dealer-mobile-finance.webp",
        kind: "mobile",
        title: "Mobile Finance Experience",
        caption: "Touch-optimized responsive layout keeping deposit and monthly payment summaries pinned while adjusting sliders."
      }
    ],
    links: []
  },
  {
    id: "retail-pos-sync",
    index: "03",
    category: "web",
    categoryLabel: "Offline-First Mobile & API",
    privacy: "PRIVATE · NDA-SAFE",
    privacyTone: "amber",
    title: "Offline-First Multi-Branch Retail POS",
    company: "Webforest Digital · Senior Full-Stack",
    summary: "Tablet point-of-sale and mobile manager companion engineered to keep selling and tracking inventory through unreliable store connections.",
    problem: "Retail mall branches frequently lost internet connectivity mid-shift, causing lost sales records and delayed end-of-day inventory reconciliation for managers.",
    built: "Built an Ionic/Angular app backed by local SQLite storage with background sync to a PHP/Laravel cloud API, paired with live daily/monthly sales analytics and branch inventory views.",
    outcome: "Scaled from 4 pilot branches to multi-region retail operations across Luzon and Visayas without losing transactions during outages.",
    stack: ["Ionic", "Angular", "PHP / Laravel", "SQLite Sync", "MySQL"],
    previewFrame: "mobile",
    urlLabel: "mobile-pos · offline sales & inventory",
    cover: "images/projects/curated/pos-sales-dashboard.webp",
    screens: [
      {
        src: "images/projects/curated/pos-sales-dashboard.webp",
        kind: "mobile",
        title: "Daily & Store Sales Dashboard",
        caption: "Instant daily, monthly, and yearly sales overview splitting store transactions and delivery orders."
      },
      {
        src: "images/projects/curated/pos-monthly-report.webp",
        kind: "mobile",
        title: "Monthly Revenue Analytics",
        caption: "12-month sales trend chart and itemized monthly revenue breakdown for branch owners."
      },
      {
        src: "images/projects/curated/pos-inventory.webp",
        kind: "mobile",
        title: "Per-Branch Inventory Tracking",
        caption: "Live beginning, ending, and sold stock counts synced cleanly across offline-capable branch devices."
      }
    ],
    links: []
  },
  {
    id: "ai-workflows-automation",
    index: "04",
    category: "ai",
    categoryLabel: "AI & Workflow Automation",
    privacy: "PUBLIC CODE & GIST",
    privacyTone: "green",
    title: "AI Engineering Harness & Business Automation",
    company: "Production AI & Open-Source Tooling",
    summary: "Quality-gated multi-agent development workflows, production LLM fault sentries, and open-source email-to-ledger accounting automation.",
    problem: "Unstructured AI coding drifts without verification gates, while manual operational tasks like log triage and bank-reimbursement entry burn hours every week.",
    built: "Created a shared multi-agent harness separating planning, implementation, and independent review with automated checks; built LLM fault sentries for IoT logs/screens; and published a Google Apps Script parser that logs bank transfer alerts directly into shared spreadsheets.",
    outcome: "Faster, verified software delivery across multiple AI tools, proactive fault detection before customers report issues, and zero manual retyping for reimbursement accounting.",
    stack: ["Multi-Agent Workflows", "OpenAI API", "TypeScript", "Google Apps Script", "Node.js"],
    previewFrame: "desktop",
    urlLabel: "public-architecture · code & write-ups",
    cover: "images/projects/curated/ai-workflow-preview.svg",
    screens: [
      {
        src: "images/projects/curated/ai-workflow-preview.svg",
        kind: "desktop",
        title: "AI Workflows & Automation Overview",
        caption: "Planner → Builder → Independent Review harness paired with production IoT fault sentries and open-source email-to-ledger automation."
      }
    ],
    links: [
      { label: "Bank Email Logger (GitHub) ↗", href: "https://github.com/msaguindang/bank-email-reimbursement-logger" },
      { label: "Multi-Agent Harness Gist ↗", href: "https://gist.github.com/msaguindang/cc81856706eac45240961ca931aabfb7" },
      { label: "Update Status Log Design Gist ↗", href: "https://gist.github.com/msaguindang/93cfac5b127c948685e1942a15b6cf78" }
    ]
  }
];
