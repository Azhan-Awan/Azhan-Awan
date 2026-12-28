"""Check a CSV file for a few common data-quality issues."""

import csv
import sys
from pathlib import Path

REQUIRED_COLUMNS = ("id", "name", "email")


def inspect_csv(file_path):
    """Return a list of human-readable data-quality findings."""
    findings = []
    seen_ids = set()

    with Path(file_path).open("r", encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)

        if not reader.fieldnames:
            return ["The CSV file is empty or has no header row."]

        missing_columns = [column for column in REQUIRED_COLUMNS
                           if column not in reader.fieldnames]
        if missing_columns:
            return ["Missing required columns: " + ", ".join(missing_columns)]

        for row_number, row in enumerate(reader, start=2):
            record_id = (row.get("id") or "").strip()
            name = (row.get("name") or "").strip()
            email = (row.get("email") or "").strip()

            for field_name, value in (("id", record_id), ("name", name),
                                      ("email", email)):
                if not value:
                    findings.append(f"Row {row_number}: {field_name} is blank.")

            if record_id:
                if record_id in seen_ids:
                    findings.append(
                        f"Row {row_number}: duplicate id '{record_id}'."
                    )
                seen_ids.add(record_id)

            if email and ("@" not in email or "." not in email.split("@")[-1]):
                findings.append(f"Row {row_number}: email looks invalid.")

    return findings


def main():
    if len(sys.argv) != 2:
        print("Usage: python main.py <csv-file>")
        return 2

    file_path = Path(sys.argv[1])
    if not file_path.is_file():
        print(f"File not found: {file_path}")
        return 2

    try:
        findings = inspect_csv(file_path)
    except (OSError, UnicodeError, csv.Error) as error:
        print(f"Could not read CSV: {error}")
        return 2

    if findings:
        print(f"Found {len(findings)} data-quality issue(s):")
        for finding in findings:
            print(f"- {finding}")
        return 1

    print("No data-quality issues found.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
