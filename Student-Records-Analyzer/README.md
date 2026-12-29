# Student Records Analyzer

A small Python command-line project that reads fictional student records from a CSV file, validates the data, and reports a class summary. It demonstrates a simple way to catch malformed records before calculating results.

**Live portfolio:** https://azhan-awan.github.io/Azhan-Awan/

## Features

- Reads student records from a CSV file using Python's standard library.
- Checks required `name`, `subject`, and `marks` fields.
- Rejects marks outside the 0–100 range and reports invalid rows.
- Calculates the class average and identifies the highest-scoring record.
- Includes a fictional sample dataset and unit tests.

## Tech stack

- Python 3.8+
- Python standard library: `csv`, `pathlib`, `unittest`
- CSV for sample data

No third-party packages are required.

## Quick start

Clone the portfolio repository and enter this project folder:

```bash
git clone https://github.com/Azhan-Awan/Azhan-Awan.git
cd Azhan-Awan/Student-Records-Analyzer
```

Run the analyzer:

```bash
python main.py
```

Run the tests:

```bash
python -m unittest -v
```

The program reads `students.csv` from the project folder by default.

## Project files

- `main.py` — CSV loading, validation, and summary calculations.
- `students.csv` — fictional example records.
- `test_main.py` — unit tests for validation and summary behavior.

## Screenshots

To add a screenshot, capture the program running in a terminal and save it as `../docs/screenshots/student-records-analyzer.png` from the repository root. Then embed it here:

```markdown
![Student Records Analyzer terminal output](../docs/screenshots/student-records-analyzer.png)
```

The image is a placeholder instruction only; no screenshot is included yet.

## Scope

This is an educational example, not a production student-information system. Use fictional or non-sensitive sample data only.
