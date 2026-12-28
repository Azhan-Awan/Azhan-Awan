# CSV Data Quality Checker

A beginner-friendly Python command-line project that checks a CSV file for common data-quality problems.

## Features
- Checks that the required columns `id`, `name`, and `email` exist.
- Finds blank required values.
- Detects duplicate IDs.
- Flags email values that do not contain a basic email-style structure.
- Prints a readable summary and row-level findings.

## Requirements
- Python 3.9 or newer
- No third-party packages

## Run
```bash
python main.py sample_data.csv
```

## Run tests
```bash
python -m unittest -v
```

## Example
The included sample file intentionally contains a blank name, a repeated ID, and an invalid email so the checks can be demonstrated.

## Learning goals
Practise reading CSV files, validating input, using functions, handling errors, and writing unit tests.

This is a learning project. The email check is deliberately basic and is not a complete email-address validator.
