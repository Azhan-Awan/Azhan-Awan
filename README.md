# Azhan Awan — Developer Portfolio

A personal developer portfolio and collection of beginner-to-intermediate practice projects focused on Python, data handling, and networking fundamentals.

<p align="left">
  <a href="https://azhan-awan.github.io/Azhan-Awan/"><strong>View Live Portfolio →</strong></a> ·
  <a href="https://github.com/Azhan-Awan">GitHub Profile</a>
</p>

[![Python project checks](https://github.com/Azhan-Awan/Azhan-Awan/actions/workflows/python-checks.yml/badge.svg)](https://github.com/Azhan-Awan/Azhan-Awan/actions/workflows/python-checks.yml)

## Overview

This repository brings together the source code for my portfolio website and six small, documented Python projects. The projects are learning exercises that demonstrate practical programming concepts such as CSV processing, validation, command-line interfaces, and unit testing.

## Featured projects

| Project | Description | Main technologies |
| --- | --- | --- |
| [Student Records Analyzer](./Student-Records-Analyzer/) | Reads fictional student records, validates marks, and calculates a summary. | Python, CSV, unittest |
| [CSV Data Quality Checker](./CSV-Data-Quality-Checker/) | Finds missing values, duplicate IDs, and basic email-format issues in CSV files. | Python, CSV, unittest |
| [IT Helpdesk Ticket Tracker](./IT-Helpdesk-Ticket-Tracker/) | Adds, lists, and closes sample support tickets stored in a CSV file. | Python, argparse, CSV |
| [Data Management Toolkit](./Data-Management-Toolkit/) | Creates, reads, validates, and summarizes sample structured records. | Python, CSV |
| [Python Basics](./Python-Basics/) | Demonstrates variables, conditions, loops, functions, lists, and dictionaries. | Python, unittest |
| [Network Learning Lab](./Network-Learning-Lab/) | Presents beginner-friendly notes about IP addressing, DNS, routers, switches, and HTTPS. | Python |
| [Office Productivity & Data Management](./Office-Productivity/) | Showcases everyday spreadsheet, document-formatting, presentation, and data-organisation tasks. | Microsoft Excel, Word, PowerPoint |

## Portfolio website

The live website is published with GitHub Pages:

**Live demo:** https://azhan-awan.github.io/Azhan-Awan/

The portfolio frontend uses:
- **HTML5** for semantic page structure
- **CSS3** for responsive layouts, visual styling, and motion effects
- **JavaScript** for interactive project details and navigation

The website is a static frontend. The Python projects are separate command-line learning exercises; Python is not required to host the portfolio on GitHub Pages.

## Tech stack

- **Languages:** Python, HTML, CSS, JavaScript
- **Python standard library:** csv, pathlib, argparse, unittest
- **Data formats:** CSV and Markdown
- **Tools:** Git, GitHub, GitHub Pages, GitHub Actions
- **Testing:** Python `unittest` in projects where tests are included

No third-party Python packages are required by the documented project examples.

## Quick start

### 1. Clone the repository

```bash
git clone https://github.com/Azhan-Awan/Azhan-Awan.git
cd Azhan-Awan
```

### 2. Run the portfolio locally

Use Python 3 to start a simple local static-file server from the repository root:

```bash
python -m http.server 8000
```

Open **http://localhost:8000** in your browser. Stop the server with `Ctrl+C`.

You can also open `index.html` directly, but the local server more closely matches normal website hosting.

### 3. Run a Python project

Each project is in its own folder. For example:

```bash
cd Student-Records-Analyzer
python main.py
python -m unittest -v
```

See the individual project README for its exact command and available tests.

## Screenshots

Screenshots can be added to `docs/screenshots/` in this repository. Use descriptive filenames, then embed them in this README with Markdown, for example:

```markdown
![Portfolio homepage](docs/screenshots/portfolio-homepage.png)
```

No screenshot is included yet; add a real capture of the running website or project before enabling the image reference.

## Repository structure

```text
.
├── index.html
├── assets/
│   ├── css/
│   └── js/
├── Student-Records-Analyzer/
├── CSV-Data-Quality-Checker/
├── IT-Helpdesk-Ticket-Tracker/
├── Data-Management-Toolkit/
├── Python-Basics/
├── Network-Learning-Lab/
└── README.md
```

## Notes

- The Python projects use fictional/sample data for demonstration. Do not add private or sensitive information.
- These are educational projects, not production student-record, data-governance, or IT-service systems.
- Networking material is for learning. Test only on systems and networks you own or are explicitly authorized to use.
- Check [GitHub Actions](https://github.com/Azhan-Awan/Azhan-Awan/actions) for current automated test and deployment results.

## Contact

- **GitHub:** [@Azhan-Awan](https://github.com/Azhan-Awan)
- **Portfolio:** https://azhan-awan.github.io/Azhan-Awan/
