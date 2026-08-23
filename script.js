/*
  Logesh N — AI Engineer Portfolio
  Interactive Logic, Neural Canvas & Terminal Copilot
*/

document.addEventListener('DOMContentLoaded', () => {
  initNeuralCanvas();
  initTypingEffect();
  initNavbarScroll();
  initTerminalCopilot();
  initCopyEmail();
  initContactForm();
  initMobileMenu();
});

/* 1. Neural Canvas Particle Network */
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 15), 70);

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.5 ? '#00f2fe' : '#7f00ff';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw particle connections
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 242, 254, ${1 - dist / 130 * 0.85})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* 2. Dynamic Typing Effect */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-element');
  if (!typingElement) return;

  const roles = [
    'AI Engineer',
    'Prompt Engineer',
    'ML Engineer',
    'Agentic Systems Architect'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* 3. Navbar Scroll Effect */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* 4. Interactive Terminal Copilot */
function initTerminalCopilot() {
  const modal = document.getElementById('terminal-modal');
  const openBtn = document.getElementById('open-terminal-btn');
  const heroBtn = document.getElementById('hero-copilot-btn');
  const closeBtn = document.getElementById('close-terminal-btn');
  const closeDot = document.getElementById('close-terminal-dot');
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');

  function openTerminal() {
    modal.classList.add('active');
    input.focus();
  }

  function closeTerminal() {
    modal.classList.remove('active');
  }

  if (openBtn) openBtn.addEventListener('click', openTerminal);
  if (heroBtn) heroBtn.addEventListener('click', openTerminal);
  if (closeBtn) closeBtn.addEventListener('click', closeTerminal);
  if (closeDot) closeDot.addEventListener('click', closeTerminal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeTerminal();
  });

  const commands = {
    help: `Available Commands:
  • <span class="cmd-highlight">skills</span>     - View technical skills & competencies
  • <span class="cmd-highlight">projects</span>   - Display flagship AI projects
  • <span class="cmd-highlight">loopix</span>     - Deep dive into Loopix IDE Architecture
  • <span class="cmd-highlight">researchai</span> - Deep dive into ResearchAI Workspace
  • <span class="cmd-highlight">education</span>  - Academic qualifications & score
  • <span class="cmd-highlight">contact</span>    - Email, LinkedIn & GitHub profiles
  • <span class="cmd-highlight">hired</span>      - Evaluate Logesh N for AI roles
  • <span class="cmd-highlight">clear</span>      - Clear terminal screen`,

    skills: `Technical Core Competencies:
  • <span class="cmd-highlight">AI/ML & GenAI:</span> LLMs, Prompt Eng, RAG, Agentic AI, LangChain, LangGraph, Vector DBs (ChromaDB, Qdrant, FAISS)
  • <span class="cmd-highlight">Programming:</span> Python (Expert), FastAPI, Flask, React, C++, Java, SQL
  • <span class="cmd-highlight">Cloud & Ops:</span> Google Cloud, Docker, Git, Vercel, Render, MCP Protocol`,

    projects: `Flagship AI Projects:
  1. <span class="cmd-highlight">Loopix</span> — AI-Native Developer IDE & Agentic OS (FastAPI, React, LangGraph, MCP)
     Live: https://loopix-five.vercel.app/
  2. <span class="cmd-highlight">ResearchAI</span> — AI-Powered Research Workspace (arXiv API, ChromaDB, SentenceTransformers)
     Live: https://logeshn554-airesearchassistant1.vercel.app/`,

    loopix: `Loopix IDE Architecture:
  • 8 Execution Modes: Plan, Code, Debug, Review, Autonomous
  • CoT Multi-Agent Runtime & AST-based context assembly
  • Fail-closed permission engine & atomic transactional file rollbacks
  • MCP Tool Integration & ChromaDB hybrid RAG`,

    researchai: `ResearchAI Workspace:
  • Multi-agent PDF/DOCX paper field extraction (13 structural fields)
  • Literature similarity scoring (0-100%) via SentenceTransformers
  • AI architecture-diagram generation & Voice I/O (Whisper + TTS)`,

    education: `Education:
  • <span class="cmd-highlight">B.Tech - AIML:</span> Bannariamman Institute of Technology (2022-2026) | CGPA: 7.88
  • <span class="cmd-highlight">Class 12:</span> Distinction (92.33%)`,

    contact: `Contact Logesh N:
  • Phone: +91 6383364683
  • Email: logeshn554@gmail.com
  • LinkedIn: https://www.linkedin.com/in/logesh-n
  • GitHub: https://github.com/logeshn554
  • LeetCode: https://leetcode.com/logeshn554`,

    hired: `<span class="gradient-text font-bold">🚀 EXCELLENT CHOICE!</span>
Logesh N is ready to engineer cutting-edge AI solutions for your team. Contact +91 6383364683 or logeshn554@gmail.com to schedule an interview!`
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim().toLowerCase();
    input.value = '';

    if (!query) return;

    // Append User Command Line
    const userLine = document.createElement('div');
    userLine.className = 'terminal-line';
    userLine.innerHTML = `<span class="terminal-prompt">logesh@ai-os:~$</span> ${query}`;
    output.appendChild(userLine);

    // Process Command
    const responseLine = document.createElement('div');
    responseLine.className = 'terminal-line';

    if (query === 'clear') {
      output.innerHTML = '';
      return;
    } else if (commands[query]) {
      responseLine.innerHTML = commands[query];
    } else {
      // Natural AI Response Simulation
      responseLine.innerHTML = `Logesh AI Bot: "${query}" — Logesh is an AI Engineer with expertise in Agentic OS, RAG, and LLM development. Type <span class="cmd-highlight">help</span> or explore his projects!`;
    }

    output.appendChild(responseLine);
    output.scrollTop = output.scrollHeight;
  });
}

/* 5. Copy Email Toast Notification */
function initCopyEmail() {
  const copyCard = document.getElementById('copy-email-card');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');

  if (!copyCard) return;

  copyCard.addEventListener('click', () => {
    const email = 'logeshn554@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast(`Copied ${email} to clipboard!`);
    }).catch(() => {
      showToast(`Email: ${email}`);
    });
  });

  function showToast(message) {
    toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
}

/* 6. Direct Contact Form Submission */
function initContactForm() {
  const form = document.getElementById('direct-message-form');
  const status = document.getElementById('form-status');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    
    status.innerHTML = `<span style="color: var(--cyan);"><i class="fa-solid fa-spinner fa-spin"></i> Sending message...</span>`;

    setTimeout(() => {
      status.innerHTML = `<span style="color: var(--green);"><i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message has been sent to Logesh.</span>`;
      form.reset();
    }, 1200);
  });
}

/* 7. Mobile Navigation Toggle */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('nav-menu');
  const links = document.querySelectorAll('.nav-link');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.innerHTML = menu.classList.contains('active') ? 
      '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}
