# CSV Data Quality Checker

A Python command-line utility that scans a CSV file for common data-quality problems. It helps demonstrate how basic validation can identify incomplete or inconsistent rows before a dataset is used elsewhere.

**Live portfolio:** https://azhan-awan.github.io/Azhan-Awan/

## Features

- Checks for the required `id`, `name`, and `email` columns.
- Reports blank required values.
- Detects duplicate IDs.
- Flags email values that fail a deliberately basic format check.
- Prints a summary and row-level findings.
- Includes a sample CSV and unit tests.

## Tech stack

- Python 3.9+
- Python standard library: `csv`, `sys`, `pathlib`, `unittest`
- CSV input files

No third-party packages are required.

## Quick start

Clone the portfolio repository and enter this project folder:

```bash
git clone https://github.com/Azhan-Awan/Azhan-Awan.git
cd Azhan-Awan/CSV-Data-Quality-Checker
```

Run the checker against the included sample:

```bash
python main.py sample_data.csv
```

Run the tests:

```bash
python -m unittest -v
```

The sample file intentionally contains issues so the validation output can be observed. The program returns a non-zero exit code when it finds issues.

## Project files

- `main.py` — CSV inspection and command-line entry point.
- `sample_data.csv` — demonstration input.
- `test_main.py` — unit tests for common findings.

## Screenshots

Capture the checker running against `sample_data.csv` and save the image as `../docs/screenshots/csv-data-quality-checker.png` from the repository root. Embed it with:

```markdown
![CSV Data Quality Checker output](../docs/screenshots/csv-data-quality-checker.png)
```

No screenshot is included yet; add an actual terminal capture before referencing the image.

## Scope and limitations

This is a learning project. The email check is intentionally simple and is not a complete email-address validator. Do not use it as the sole validation step for production data.
