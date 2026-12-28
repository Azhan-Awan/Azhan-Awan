# Student Records Analyzer

A beginner-friendly Python project that reads fictional student records from a CSV file, validates the data, and prints a simple class summary.

## Features

- Reads records from a CSV file using Python's standard library.
- Checks that required fields are present and marks are within the 0–100 range.
- Calculates class average and identifies the highest-scoring record.
- Keeps the example dataset fictional.

## Run

Requires Python 3.8 or newer. No third-party packages are needed.

```bash
python main.py
```

Run the tests:

```bash
python -m unittest
```

## Project files

- `main.py` — CSV loading, validation, and summary functions.
- `students.csv` — small fictional example dataset.
- `test_main.py` — unit tests for validation and summary calculations.

## Learning goals

Practise file handling, CSV parsing, functions, exceptions, data validation, and unit testing.

This is an educational example, not a production student-information system.
