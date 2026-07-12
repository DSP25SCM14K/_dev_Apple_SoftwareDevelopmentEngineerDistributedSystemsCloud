const dynamicPhrases = [
  "control planes that schedule work across failure domains",
  "quota management, fair-share allocation, and host placement strategy",
  "Java, GoLang, and Python services backed by PostgreSQL, etcd, and ZooKeeper",
  "multi-site cloud infrastructure with Kubernetes, Terraform, Helm, and CI/CD",
  "performance analysis through profiling, load testing, telemetry, and SLOs",
  "production rollouts with alerts, runbooks, incident response, and RCA"
];

const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer (Distributed Systems / Control Plane)",
    location: "Chicago, IL",
    dates: "Mar 2025 - Present",
    bullets: [
      "Improved control plane p99 latency to sub-second levels as measured by 1K+ daily active users by designing distributed control-plane components with resource scheduling, quota management, and fair-share allocation algorithms in Java, Python, and GoLang across multi-AZ clusters.",
      "Sustained 99.95% service availability as measured by tier-one SLA targets by engineering high-availability patterns, circuit breakers, and automated failover for Kafka and RabbitMQ message brokers with comprehensive monitoring, alerting, and incident runbooks.",
      "Reduced platform provisioning time by 50% as measured by deployment cycles by automating Kubernetes orchestration, PostgreSQL stateful set deployment, and etcd cluster configuration with Terraform and Helm across failure domains and availability zones.",
      "Increased async job throughput by 35% as measured by production benchmarks by optimizing worker pool scheduling, visibility timeout handling, and channel-based routing with Zookeeper coordination, validated through performance profiling and load testing.",
      "Accelerated team delivery velocity as measured by sprint completion rates by defining coding standards, leading control-plane design reviews, and mentoring 3 engineers on distributed systems fundamentals and operational excellence in Agile sprints."
    ]
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer (Backend / Platform Infrastructure)",
    location: "Chicago, IL",
    dates: "Aug 2023 - Mar 2025",
    bullets: [
      "Reduced API response latency by 30% as measured by 10K+ concurrent users by architecting scalable Java and Python backend services with Redis caching, async Kafka pipelines, and PostgreSQL persistence on multi-site cloud infrastructure.",
      "Sustained 99.9% production uptime as measured by tier-one SLA targets by building comprehensive monitoring dashboards, automated alerting, and on-call incident response runbooks with systematic root-cause analysis for critical internet services.",
      "Tripled deployment frequency as measured by release cadence by establishing CI/CD pipelines with GitHub Actions, Docker, and Kubernetes, implementing test gates, blue-green rollouts, and automated rollback validation.",
      "Increased resource utilization by 40% as measured by cluster metrics by designing event-driven worker scheduling and SQS-based task distribution with auto-scaling policies, improving platform throughput and cost efficiency.",
      "Reduced operational toil by 25% as measured by incident recurrence by leading code reviews, mentoring engineers on distributed debugging, and partnering with SREs to implement durable fixes and platform-wide reliability improvements."
    ]
  },
  {
    company: "Tata Steel",
    role: "Software Engineer (Java / Cloud Infrastructure)",
    location: "",
    dates: "Apr 2018 - Aug 2023",
    bullets: [
      "Improved API response times by 40% and sustained 99.99% uptime as measured by enterprise SLAs by architecting cloud-native Java microservices with Kafka-based async decoupling, multi-datacenter deployment automation, and OCI (VCN, IAM, compartments) networking across wide-area networks.",
      "Reduced manual processing time by 60% as measured by operational efficiency by designing end-to-end automation pipelines with OCI Queue-based async workflows, applying OS-level process scheduling and disk I/O optimizations for enterprise-scale distributed data platforms.",
      "Decreased production incidents by 45% as measured by incident volume by implementing deployment monitoring, automated alerting, capacity planning, and structured on-call incident management for business-critical services with etcd-backed service discovery.",
      "Doubled release cadence as measured by deployment frequency by driving Agile adoption, Jenkins-based CI/CD automation, automated JUnit testing, and peer code review standards, ensuring same-day resolution readiness for production issues.",
      "Delivered datacenter architecture modernization as measured by platform scalability by leading cross-functional teams to redesign host placement strategies and failure domain isolation, mentoring junior engineers and integrating Rust and C++ performance-critical components."
    ]
  }
];

const projects = [
  {
    name: "Voting App on Kubernetes",
    category: "infra",
    kicker: "Cloud-native microservices",
    description: "Multi-service distributed application on Kubernetes with container orchestration, service communication, rolling upgrades, and deployment foundations.",
    tags: ["Kubernetes", "Docker", "DevOps"],
    source: "https://github.com/devthedevil/Kubernetes-K8",
    demo: "https://github.com/devthedevil/Kubernetes-K8"
  },
  {
    name: "AskMyStore",
    category: "agents",
    kicker: "Agentic RAG application",
    description: "Production-style agentic RAG application with retrieval, service orchestration, serverless backend patterns, and observable model flow.",
    tags: ["LangGraph", "RAG", "DynamoDB"],
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/"
  },
  {
    name: "AgentFlow",
    category: "agents",
    kicker: "Agent SDK",
    description: "Agent orchestration project focused on handoffs, tool calls, structured workflow execution, and autonomous task routing.",
    tags: ["OpenAI", "Agents", "Tools"],
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    demo: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    name: "MCP Tool Integrations",
    category: "agents",
    kicker: "Tool safety surface",
    description: "MCP-based integrations connecting LLM agents to external tools and APIs through standardized, controlled interfaces.",
    tags: ["MCP", "Agents", "Tools"],
    source: "https://github.com/devthedevil/MCP",
    demo: "https://github.com/devthedevil/MCP"
  },
  {
    name: "LangChain Chat with Search",
    category: "agents",
    kicker: "Search-augmented LLM app",
    description: "Conversational search system using retrieval, external search tools, and context-aware response generation.",
    tags: ["LangChain", "RAG", "Search"],
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    demo: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    name: "HireLoop",
    category: "infra",
    kicker: "Distributed workflow service",
    description: "Concurrent backend service with REST APIs, worker-pool task scheduling, quota-aware workflow design, and container deployment foundations.",
    tags: ["Go", "PostgreSQL", "Docker"],
    source: "https://github.com/devthedevil/hireloop",
    demo: "https://github.com/devthedevil/hireloop"
  },
  {
    name: "Real-time Stock Market Analysis Pipeline",
    category: "infra",
    kicker: "Streaming infrastructure",
    description: "Real-time analysis pipeline built around event processing, streaming data movement, backpressure, and production-style analytics flow.",
    tags: ["Kafka", "Python", "Streaming"],
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    demo: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    name: "TradeSentinel",
    category: "data",
    kicker: "Risk analytics",
    description: "Market intelligence interface combining signal dashboards, analytics, live deployment polish, and product-ready UX.",
    tags: ["React", "Analytics", "Markets"],
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    name: "CME MDP 3.0 Multicast Feed Handler",
    category: "systems",
    kicker: "Low-latency C++",
    description: "C++ multicast market data feed handler for binary protocol parsing, order book reconstruction, batching, and network throughput.",
    tags: ["C++", "UDP", "Low latency"],
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    demo: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    name: "EXPOS Experimental Operating System",
    category: "systems",
    kicker: "Operating systems",
    description: "Experimental operating system work covering systems concepts, process behavior, and low-level execution mechanics.",
    tags: ["OS", "Systems", "C"],
    source: "https://github.com/devthedevil/EXPOS",
    demo: "https://github.com/devthedevil/EXPOS"
  },
  {
    name: "Character Device Driver",
    category: "systems",
    kicker: "Kernel interface",
    description: "Linux character device driver implementation for device-level programming and kernel/user-space interaction.",
    tags: ["Linux", "Kernel", "C"],
    source: "https://github.com/devthedevil/Character-Device-Driver",
    demo: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    name: "16-Bit RISC Processor",
    category: "systems",
    kicker: "Computer architecture",
    description: "Hardware lab project implementing processor concepts across instruction flow, datapath behavior, and digital design.",
    tags: ["Verilog", "RISC", "Hardware"],
    source: "https://github.com/devthedevil/Hardware-lab",
    demo: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    name: "Oxide HV",
    category: "systems",
    kicker: "Rust virtualization",
    description: "Rust systems project exploring hypervisor concepts, host execution boundaries, and control-plane style architecture walkthroughs.",
    tags: ["Rust", "Systems", "Virtualization"],
    source: "https://github.com/devthedevil/oxide-hv",
    demo: "https://oxide-hv.vercel.app/"
  },
  {
    name: "Movie Recommendation Systems",
    category: "data",
    kicker: "IEEE publication",
    description: "Comparative study of recommendation systems using feature engineering, model comparison, and evaluation.",
    tags: ["ML", "Research", "Recommendations"],
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    demo: "https://ieeexplore.ieee.org/document/10094480",
    extra: {
      label: "Certificate",
      href: "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view"
    }
  },
  {
    name: "STRANGERS",
    category: "data",
    kicker: "Full-stack app",
    description: "React application with live deployment, interface state, and product-style UI delivery.",
    tags: ["React", "Frontend", "Deployment"],
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    name: "Pitch Perfect",
    category: "data",
    kicker: "iOS audio app",
    description: "iOS application exploring audio capture, transformation, and mobile interaction patterns.",
    tags: ["iOS", "Swift", "Audio"],
    source: "https://github.com/devthedevil/Pitch_Perfect",
    demo: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    name: "Tic Tac Toe",
    category: "data",
    kicker: "Android app",
    description: "Android game project demonstrating mobile UI, state handling, and application logic.",
    tags: ["Android", "Mobile", "Game"],
    source: "https://github.com/devthedevil/TicTacToe-Game",
    demo: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

function startTypewriter() {
  const target = document.querySelector("#typewriter");
  if (!target) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = dynamicPhrases[phraseIndex];
    if (deleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    target.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 28 : 54;
    if (!deleting && charIndex === phrase.length) {
      delay = 1450;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % dynamicPhrases.length;
      delay = 280;
    }

    window.setTimeout(tick, delay);
  };

  tick();
}

function renderExperience() {
  const list = document.querySelector("#experience-list");
  if (!list) return;

  list.innerHTML = experience
    .map(
      (item) => `
        <article class="experience-card">
          <div class="experience-meta">
            <h3>${item.company}</h3>
            <p class="role">${item.role}</p>
            <p>${item.location ? `${item.location} | ` : ""}${item.dates}</p>
          </div>
          <ul>
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderProjects(filter = "all") {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map((project, index) => {
      const hidden = filter !== "all" && project.category !== filter ? " is-hidden" : "";
      const accent = ["#58f3df", "#9b7cff", "#ffb55e", "#78e2a5", "#ff7e96"][index % 5];
      return `
        <article class="project-card${hidden}" style="--accent: ${accent}">
          <span class="project-kicker">${project.kicker}</span>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="tag-list">
            ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <div class="project-links">
            <a href="${project.source}" target="_blank" rel="noreferrer">Source</a>
            <a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>
            ${project.extra ? `<a href="${project.extra.href}" target="_blank" rel="noreferrer">${project.extra.label}</a>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function animateMetrics() {
  const metrics = document.querySelectorAll(".metric-number");
  if (!metrics.length) return;

  const run = (entry) => {
    const node = entry.target;
    const value = Number(node.dataset.count || "0");
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(value * eased).toString();
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.done) return;
        entry.target.dataset.done = "true";
        run(entry);
      });
    },
    { threshold: 0.5 }
  );

  metrics.forEach((metric) => observer.observe(metric));
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupCanvas() {
  const canvas = document.querySelector("#agent-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let particles = [];

  const colors = ["rgba(88, 243, 223, 0.75)", "rgba(155, 124, 255, 0.58)", "rgba(255, 181, 94, 0.56)", "rgba(120, 226, 165, 0.58)"];

  const resize = () => {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const count = Math.min(94, Math.max(38, Math.floor(window.innerWidth / 18)));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25 * window.devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.25 * window.devicePixelRatio,
      size: (Math.random() * 1.7 + 0.7) * window.devicePixelRatio,
      color: colors[index % colors.length]
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      if (!reduceMotion) {
        p.x += p.vx;
        p.y += p.vy;
      }
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      context.beginPath();
      context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      context.fillStyle = p.color;
      context.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 145 * window.devicePixelRatio;
        if (distance < maxDistance) {
          context.beginPath();
          context.moveTo(p.x, p.y);
          context.lineTo(q.x, q.y);
          context.strokeStyle = `rgba(88, 243, 223, ${0.11 * (1 - distance / maxDistance)})`;
          context.lineWidth = window.devicePixelRatio;
          context.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  startTypewriter();
  renderExperience();
  renderProjects();
  setupFilters();
  animateMetrics();
  setupReveal();
  setupCanvas();
});
