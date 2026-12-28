# Portfolio Project Tracker

A practical checklist for improving this learning portfolio. A project is not marked complete until its behavior, tests, and documentation have been checked.

**GitHub Project board:** [Azhan Awan – Development Portfolio](https://github.com/users/Azhan-Awan/projects)  
**Automated checks:** [GitHub Actions](https://github.com/Azhan-Awan/Azhan-Awan/actions)

## Project overview

| Project | Source | Evidence to review | Next improvement |
| --- | --- | --- | --- |
| Python Basics | [Folder](./Python-Basics/) | Example functions and unit tests | Add examples for dictionaries and file handling |
| Network Learning Lab | [Folder](./Network-Learning-Lab/) | Networking term reference and tests | Add carefully sourced subnetting and troubleshooting notes |
| Data Management Toolkit | [Folder](./Data-Management-Toolkit/) | CSV sample creation, reading, and tests | Report skipped rows and malformed input clearly |
| Student Records Analyzer | [Folder](./Student-Records-Analyzer/) | CSV validation, summary calculations, tests | Add clearer type hints and edge-case coverage |
| CSV Data Quality Checker | [Folder](./CSV-Data-Quality-Checker/) | Blank fields, duplicate IDs, email checks | Add configurable required columns and a summary report |
| IT Helpdesk Ticket Tracker | [Folder](./IT-Helpdesk-Ticket-Tracker/) | Add, list, and close ticket operations | Validate malformed ticket files and duplicate IDs |

## Verification status

The GitHub Actions workflow is configured to compile each of the six project folders and run its standard-library unit tests on pushes and pull requests.

- [x] Workflow is present in `.github/workflows/python-checks.yml`.
- [x] A recent workflow run completed successfully: [open run history](https://github.com/Azhan-Awan/Azhan-Awan/actions).
- [ ] Run each project manually using its README instructions.
- [ ] Review edge cases and record actual sample output.
- [ ] Confirm the public portfolio website is deployed and working.

A successful CI run means the automated checks passed for that commit. It does not replace manual review or prove that every real-world use case is covered.

## Definition of done

Move a project to **Done** on the board only when:

1. Its README has accurate setup and run instructions.
2. Its main behavior has been tried with fictional sample data.
3. Tests pass locally and in GitHub Actions.
4. Important invalid-input and edge cases are covered.
5. The code is readable and the output is understandable.
6. No passwords, API keys, personal records, or other private data are committed.

## Next milestones

- [ ] Improve validation and error handling across the six projects.
- [ ] Add useful examples and expected output to each README.
- [ ] Publish and verify the portfolio website with GitHub Pages.
- [ ] Build one deeper project with a clear user problem and measurable features.
- [ ] Keep board statuses aligned with verified work.

## Progress integrity

These are learning projects, not paid employment or professional production systems. Describe skills and project outcomes accurately. Update this tracker when work is actually completed, not merely planned.
