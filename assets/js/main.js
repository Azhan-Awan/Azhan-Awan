(() => {
  "use strict";

  const menuButton = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.focus();
      }
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const projectData = {
    "Student-Records-Analyzer": {
      title: "Student Records Analyzer",
      type: "PYTHON / DATA PROCESSING",
      description: "A beginner-friendly command-line program that reads fictional student records from CSV, validates required fields and marks, and produces a simple class summary.",
      features: ["Reads CSV records using Python's standard library.", "Checks name, subject, and marks fields.", "Rejects invalid marks outside the 0–100 range.", "Calculates the class average and identifies the highest-scoring record.", "Includes fictional sample records and unit tests."],
      tags: ["Python", "csv", "pathlib", "unittest"],
      run: "python main.py",
      test: "python -m unittest -v",
      learning: "File handling, CSV parsing, functions, exceptions, input validation, and unit testing.",
      source: "Student-Records-Analyzer"
    },
    "CSV-Data-Quality-Checker": {
      title: "CSV Data Quality Checker",
      type: "PYTHON / DATA QUALITY",
      description: "A command-line tool that checks a CSV file for common data-quality issues and prints readable row-level findings.",
      features: ["Checks for required id, name, and email columns.", "Finds blank required values.", "Detects duplicate identifiers.", "Flags email values that fail a basic format check.", "Includes sample data and unit tests."],
      tags: ["Python", "csv", "Validation", "unittest"],
      run: "python main.py sample_data.csv",
      test: "python -m unittest -v",
      learning: "CSV reading, validation logic, error handling, command-line arguments, and testing. The email check is deliberately basic.",
      source: "CSV-Data-Quality-Checker"
    },
    "IT-Helpdesk-Ticket-Tracker": {
      title: "IT Helpdesk Ticket Tracker",
      type: "PYTHON / COMMAND LINE",
      description: "A small local ticket tracker that demonstrates how basic IT support requests can be recorded and reviewed.",
      features: ["Adds a ticket with a title and requester.", "Lists saved tickets and their status.", "Closes a ticket by its ID.", "Stores records in a local CSV file.", "Uses fictional demonstration tickets."],
      tags: ["Python", "argparse", "csv", "pathlib"],
      run: 'python main.py add "Wi-Fi not connecting" "Amina"',
      test: "python -m unittest -v",
      learning: "Command-line interfaces, CSV storage, file operations, validation, and basic record management.",
      source: "IT-Helpdesk-Ticket-Tracker"
    },
    "Data-Management-Toolkit": {
      title: "Data Management Toolkit",
      type: "PYTHON / STRUCTURED DATA",
      description: "A small Python exercise for creating, reading, validating, and summarising structured sample records.",
      features: ["Creates a sample CSV file when one does not exist.", "Reads structured records.", "Keeps rows with the required fields.", "Prints a count and record summary.", "Uses fictional sample information."],
      tags: ["Python", "csv", "pathlib"],
      run: "python manage_data.py",
      test: "python -m unittest -v",
      learning: "Structured data handling, file paths, CSV reading and writing, and basic record validation.",
      source: "Data-Management-Toolkit"
    },
    "Python-Basics": {
      title: "Python Basics",
      type: "PYTHON / FOUNDATIONS",
      description: "A collection of short beginner examples covering core Python programming concepts.",
      features: ["Variables and common data types.", "Input and output.", "Conditional statements and loops.", "Functions, lists, and dictionaries.", "Small documented examples with tests."],
      tags: ["Python", "Functions", "Lists", "unittest"],
      run: "python basics.py",
      test: "python -m unittest -v",
      learning: "Core programming syntax, breaking problems into functions, and practising basic logic.",
      source: "Python-Basics"
    },
    "Network-Learning-Lab": {
      title: "Network Learning Lab",
      type: "IT / NETWORKING FUNDAMENTALS",
      description: "A beginner-level reference project for common computer networking terms and fundamental concepts.",
      features: ["Explains IP addresses and private ranges.", "Introduces DNS and name resolution.", "Describes routers and switches.", "Compares HTTP and HTTPS concepts.", "Encourages responsible, authorised troubleshooting practice."],
      tags: ["Networking", "Python", "DNS", "HTTPS"],
      run: "python network_notes.py",
      test: "python -m unittest -v",
      learning: "Networking terminology, IP concepts, DNS, network devices, and safe troubleshooting fundamentals.",
      source: "Network-Learning-Lab"
    },
    "Office-Productivity": {
      title: "Office Productivity & Data Management",
      type: "MICROSOFT OFFICE / ADMINISTRATIVE SUPPORT",
      description: "A practical skills showcase covering everyday office and administrative tasks across spreadsheets, documents, presentations, and organised records.",
      features: ["Excel: data entry, worksheet formatting, sorting, filtering, and basic formulas.", "Word: document creation, headings, tables, page layout, and formatting.", "PowerPoint: organising information into clear, readable slides.", "Data management: organising records and checking entries for completeness.", "Screenshot instructions are provided for adding genuine sample work."],
      tags: ["Microsoft Excel", "Microsoft Word", "PowerPoint", "Data organisation"],
      run: "Skills showcase — no executable program is required.",
      test: "Review genuine sample documents or screenshots when added.",
      learning: "Everyday office productivity and administrative support. This showcase does not claim advanced Excel automation, macros, or VBA.",
      source: "Office-Productivity"
    }
  };

  const dialog = document.querySelector("[data-project-dialog]");
  let lastTrigger = null;

  if (dialog) {
    const setText = (selector, value) => {
      const element = dialog.querySelector(selector);
      if (element) element.textContent = value;
    };

    const openProject = trigger => {
      const data = projectData[trigger.getAttribute("data-project")];
      if (!data) return;

      lastTrigger = trigger;
      setText("[data-dialog-title]", data.title);
      setText("[data-dialog-type]", data.type);
      setText("[data-dialog-description]", data.description);
      setText("[data-dialog-run]", data.run);
      setText("[data-dialog-test]", data.test);
      setText("[data-dialog-learning]", data.learning);

      const featureList = dialog.querySelector("[data-dialog-features]");
      const tagList = dialog.querySelector("[data-dialog-tags]");
      if (!featureList || !tagList) return;

      featureList.replaceChildren();
      data.features.forEach(feature => {
        const item = document.createElement("li");
        item.textContent = feature;
        featureList.appendChild(item);
      });

      tagList.replaceChildren();
      data.tags.forEach(tag => {
        const item = document.createElement("span");
        item.textContent = tag;
        tagList.appendChild(item);
      });

      const sourceLink = dialog.querySelector("[data-dialog-source]");
      if (sourceLink) {
        sourceLink.href = "https://github.com/Azhan-Awan/Azhan-Awan/tree/main/" + encodeURIComponent(data.source);
        sourceLink.setAttribute("aria-label", "Open source files for " + data.title);
      }

      if (typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    };

    const closeProject = () => {
      if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
      if (lastTrigger) lastTrigger.focus();
    };

    document.addEventListener("click", event => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const trigger = target.closest("[data-project]");
      if (trigger) {
        openProject(trigger);
        return;
      }

      if (target.closest("[data-dialog-close]")) {
        closeProject();
      }
    });

    dialog.addEventListener("click", event => {
      if (event.target === dialog) closeProject();
    });

    dialog.addEventListener("close", () => {
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    });
  }

  const canvas = document.getElementById("hero-particles");
  if (canvas && !reduceMotion) {
    const context = canvas.getContext && canvas.getContext("2d");
    if (context) {
      let width = 0;
      let height = 0;
      let points = [];
      let frameId = 0;
      let resizeTimer = 0;

      const resize = () => {
        const bounds = canvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        width = bounds.width;
        height = bounds.height;
        canvas.width = Math.max(1, Math.floor(width * ratio));
        canvas.height = Math.max(1, Math.floor(height * ratio));
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const count = Math.min(38, Math.max(16, Math.floor(width / 28)));
        points = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - .5) * .16,
          vy: (Math.random() - .5) * .16,
          radius: Math.random() * 1.25 + .45
        }));
      };

      const draw = () => {
        context.clearRect(0, 0, width, height);
        points.forEach((point, index) => {
          point.x += point.vx;
          point.y += point.vy;
          if (point.x < 0 || point.x > width) point.vx *= -1;
          if (point.y < 0 || point.y > height) point.vy *= -1;

          context.beginPath();
          context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
          context.fillStyle = "rgba(142,190,224,.58)";
          context.fill();

          for (let next = index + 1; next < points.length; next += 1) {
            const other = points[next];
            const distance = Math.hypot(point.x - other.x, point.y - other.y);
            if (distance < 100) {
              context.beginPath();
              context.moveTo(point.x, point.y);
              context.lineTo(other.x, other.y);
              context.strokeStyle = "rgba(121,234,223," + ((1 - distance / 100) * .11) + ")";
              context.lineWidth = 1;
              context.stroke();
            }
          }
        });
        frameId = window.requestAnimationFrame(draw);
      };

      resize();
      draw();

      window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 150);
      }, { passive: true });

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          window.cancelAnimationFrame(frameId);
        } else {
          window.cancelAnimationFrame(frameId);
          frameId = window.requestAnimationFrame(draw);
        }
      });
    }
  }
})();