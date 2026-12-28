# Portfolio Project Tracker

This tracker links each learning project to its source folder and records practical next steps. Progress should be changed only after the work has actually been completed and checked.

**Project board:** [Azhan Awan – Development Portfolio](https://github.com/users/Azhan-Awan/projects)

## Current learning projects

| Project | Source | Current stage | Next review |
| --- | --- | --- | --- |
| Python Basics | [Open folder](./Python-Basics/) | Learning | Run the examples and add one original exercise |
| Network Learning Lab | [Open folder](./Network-Learning-Lab/) | Learning | Review the notes and verify the example output |
| Data Management Toolkit | [Open folder](./Data-Management-Toolkit/) | Learning | Test the sample data workflow and document edge cases |
| Student Records Analyzer | [Open folder](./Student-Records-Analyzer/) | Learning | Run the program and unit tests; document sample output |
| CSV Data Quality Checker | [Open folder](./CSV-Data-Quality-Checker/) | Learning | Test valid and invalid CSV examples; document findings |
| IT Helpdesk Ticket Tracker | [Open folder](./IT-Helpdesk-Ticket-Tracker/) | Learning | Create, list, and close sample tickets; verify saved data |

## Automated checks added

Unit tests now cover the Python Basics, Network Learning Lab, and Data Management Toolkit examples. A GitHub Actions workflow at `.github/workflows/python-checks.yml` compiles all six project folders and runs each folder's standard-library unit tests on pushes and pull requests. The first workflow run still needs to complete successfully before the projects can be marked as verified.

## Planned portfolio tasks

- [ ] Publish Portfolio Website — enable and verify GitHub Pages, then add the live URL here.
- [ ] Test All Python Projects — review the first GitHub Actions run, fix any failures, then run each project using its README instructions and record the results.

## Definition of done

A project can be moved to **Done** on the board only when:

1. The instructions in its README have been followed successfully.
2. The main features have been tested with sample input.
3. Any included tests pass.
4. The README explains what the project does and how to run it.
5. The repository contains no passwords, API keys, or private data.

## Updating progress

Use the GitHub Project board to move cards between **Todo**, **In Progress**, and **Done**. Keep the board status consistent with the evidence recorded here. These are learning projects; describe them honestly as practice work rather than professional work experience.
