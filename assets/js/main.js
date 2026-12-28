(() => {
  "use strict";
  const menuButton = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  const canvas = document.getElementById("particles");
  if (canvas && !reduceMotion) {
    const context = canvas.getContext("2d");
    if (context) {
      let width = 0, height = 0, points = [], frame = 0;
      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = rect.width; height = rect.height;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(48, Math.max(18, Math.floor(width / 24)));
        points = Array.from({ length: count }, () => ({
          x: Math.random() * width, y: Math.random() * height,
          vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
          r: Math.random() * 1.4 + .5
        }));
      };
      const draw = () => {
        context.clearRect(0, 0, width, height);
        points.forEach((p, i) => {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          context.beginPath(); context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          context.fillStyle = "rgba(139,190,255,.62)"; context.fill();
          for (let j = i + 1; j < points.length; j++) {
            const q = points[j], dx = p.x - q.x, dy = p.y - q.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 105) {
              context.beginPath(); context.moveTo(p.x, p.y); context.lineTo(q.x, q.y);
              context.strokeStyle = `rgba(110,231,224,${(1 - distance / 105) * .12})`;
              context.lineWidth = 1; context.stroke();
            }
          }
        });
        frame = window.requestAnimationFrame(draw);
      };
      resize();
      draw();
      let resizeTimer;
      window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 120);
      }, { passive: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) window.cancelAnimationFrame(frame);
        else if (!reduceMotion) draw();
      });
    }
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const projectData = {
    "Student-Records-Analyzer": {
      title: "Student Records Analyzer",
      description: "Reads fictional student records from CSV, checks required fields and mark ranges, then calculates a class average and identifies the highest-scoring record.",
      features: ["CSV loading with Python's standard library", "Required-field and 0–100 marks validation", "Class average and highest-score summary", "Fictional sample data and unit tests"],
      run: "python main.py",
      test: "python -m unittest",
      learning: "File handling, CSV parsing, functions, exceptions, data validation and unit testing."
    },
    "CSV-Data-Quality-Checker": {
      title: "CSV Data Quality Checker",
      description: "A command-line utility that checks CSV files for common data-quality problems and prints a readable summary with row-level findings.",
      features: ["Checks required id, name and email columns", "Finds blank required values", "Detects duplicate IDs", "Flags basic email-format issues"],
      run: "python main.py sample_data.csv",
      test: "python -m unittest -v",
      learning: "CSV reading, input validation, error handling, functions and unit testing. Its email check is intentionally basic."
    },
    "IT-Helpdesk-Ticket-Tracker": {
      title: "IT Helpdesk Ticket Tracker",
      description: "A small command-line ticket tracker showing how a basic support desk can record and review requests using local CSV storage.",
      features: ["Add a ticket with a title and requester", "List saved tickets", "Close a ticket using its ID", "Keep records between runs in a CSV file"],
      run: 'python main.py add "Wi-Fi not connecting" "Amina"',
      test: "python -m unittest",
      learning: "Command-line arguments, CSV storage, functions, input validation and simple record management."
    },
    "Data-Management-Toolkit": {
      title: "Data Management Toolkit",
      description: "A small Python project for practising structured data handling with CSV files.",
      features: ["Read records from a CSV file", "Validate required fields", "Display a simple record summary", "Create a sample CSV if one does not exist"],
      run: "python manage_data.py",
      test: "python -m unittest",
      learning: "Structured data handling, file operations and basic validation. Use sample data only."
    },
    "Python-Basics": {
      title: "Python Basics",
      description: "A beginner-friendly collection of small Python examples covering core programming concepts.",
      features: ["Variables and data types", "Input and output", "Conditions and loops", "Functions, lists and dictionaries"],
      run: "python basics.py",
      test: "Small documented examples",
      learning: "Core Python syntax and foundational programming concepts."
    },
    "Network-Learning-Lab": {
      title: "Network Learning Lab",
      description: "A beginner-level learning reference for understanding common computer networking concepts through notes and a small reference script.",
      features: ["IP addresses and private ranges", "DNS and name resolution", "HTTP versus HTTPS", "Routers, switches and basic troubleshooting concepts"],
      run: "python network_notes.py",
      test: "Conceptual reference project",
      learning: "Networking fundamentals and responsible troubleshooting. Practise only on systems and networks you own or are authorised to use."
    }
  };

  const dialog = document.querySelector("[data-project-dialog]");
  if (dialog) {
    const title = dialog.querySelector("[data-dialog-title]");
    const description = dialog.querySelector("[data-dialog-description]");
    const features = dialog.querySelector("[data-dialog-features]");
    const run = dialog.querySelector("[data-dialog-run]");
    const test = dialog.querySelector("[data-dialog-test]");
    const learning = dialog.querySelector("[data-dialog-learning]");
    const source = dialog.querySelector("[data-dialog-source]");
    document.querySelectorAll("[data-project]").forEach(button => {
      button.addEventListener("click", () => {
        const slug = button.dataset.project;
        const data = projectData[slug];
        if (!data) return;
        title.textContent = data.title;
        description.textContent = data.description;
        features.replaceChildren(...data.features.map(item => {
          const li = document.createElement("li");
          li.textContent = item;
          return li;
        }));
        run.textContent = data.run;
        test.textContent = data.test;
        learning.textContent = data.learning;
        source.href = "https://github.com/Azhan-Awan/Azhan-Awan/tree/main/" + encodeURIComponent(slug);
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      });
    });
    dialog.querySelectorAll("[data-dialog-close]").forEach(button => {
      button.addEventListener("click", () => {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
      });
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog && typeof dialog.close === "function") dialog.close();
    });
  }

  // Robust delegated handler for project cards (also supports browsers without native dialog APIs).
  document.addEventListener("click", function (event) {
    const trigger = event.target.closest && event.target.closest("[data-project]");
    if (trigger) {
      const key = trigger.getAttribute("data-project");
      const details = projectData[key];
      const panel = document.querySelector("[data-project-dialog]");
      if (!details || !panel) return;
      panel.querySelector("[data-dialog-title]").textContent = details.title;
      panel.querySelector("[data-dialog-description]").textContent = details.description;
      const list = panel.querySelector("[data-dialog-features]");
      list.replaceChildren();
      details.features.forEach(function (feature) {
        const item = document.createElement("li");
        item.textContent = feature;
        list.appendChild(item);
      });
      panel.querySelector("[data-dialog-run]").textContent = details.run;
      panel.querySelector("[data-dialog-test]").textContent = details.test;
      panel.querySelector("[data-dialog-learning]").textContent = details.learning;
      panel.querySelector("[data-dialog-source]").href =
        "https://github.com/Azhan-Awan/Azhan-Awan/tree/main/" + encodeURIComponent(key);
      try {
        if (typeof panel.showModal === "function") panel.showModal();
        else panel.setAttribute("open", "");
      } catch (error) {
        panel.setAttribute("open", "");
      }
      return;
    }
    const close = event.target.closest && event.target.closest("[data-dialog-close]");
    if (close) {
      const panel = document.querySelector("[data-project-dialog]");
      if (panel && typeof panel.close === "function" && panel.open) panel.close();
      else if (panel) panel.removeAttribute("open");
    }
  });
  const projectPanel = document.querySelector("[data-project-dialog]");
  if (projectPanel) {
    projectPanel.addEventListener("click", function (event) {
      if (event.target === projectPanel && typeof projectPanel.close === "function") projectPanel.close();
    });
  }
})();