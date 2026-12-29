# Data Management Toolkit

A beginner-friendly Python script that creates, reads, and summarizes structured sample records in a CSV file. It demonstrates a simple workflow for organizing tabular data and skipping rows with missing required values.

**Live portfolio:** https://azhan-awan.github.io/Azhan-Awan/

## Features

- Creates a sample CSV file when one is not already present.
- Reads structured records from the CSV file.
- Keeps rows that contain all required fields: name, course, and status.
- Prints the number of valid records and their values.
- Uses fictional sample data.

## Tech stack

- Python 3.9+
- Python standard library: `csv` and `pathlib`
- CSV for structured data storage

No third-party packages are required.

## Quick start

Clone the portfolio repository and enter this project folder:

```bash
git clone https://github.com/Azhan-Awan/Azhan-Awan.git
cd Azhan-Awan/Data-Management-Toolkit
```

Run the script:

```bash
python manage_data.py
```

On the first run, the script creates `sample_records.csv` in the current working directory if the file does not already exist.

## Project files

- `manage_data.py` — sample-file creation, CSV reading, and record summary.
- `sample_records.csv` — generated sample data after the first run, if present in your checkout.

## Screenshots

After running the script, capture the terminal output and save it as `../docs/screenshots/data-management-toolkit.png` from the repository root. Add it to this section using:

```markdown
![Data Management Toolkit output](../docs/screenshots/data-management-toolkit.png)
```

No screenshot is included yet.

## Scope

This is a learning exercise, not a production data-management system. Use sample data only; do not store personal, confidential, or sensitive records in this repository.
