"""Beginner example: create, read, and summarize a CSV file."""

import csv
from pathlib import Path

DATA_FILE = Path("sample_records.csv")
FIELDS = ["name", "course", "status"]
SAMPLE_ROWS = [
    {"name": "Areeb", "course": "Python Basics", "status": "Learning"},
    {"name": "Sara", "course": "Networking", "status": "Practising"},
    {"name": "Hamza", "course": "Data Skills", "status": "Learning"},
]


def create_sample_file() -> None:
    if DATA_FILE.exists():
        return

    with DATA_FILE.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(SAMPLE_ROWS)


def read_records() -> list[dict[str, str]]:
    with DATA_FILE.open("r", newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        return [
            row for row in reader
            if all(row.get(field, "").strip() for field in FIELDS)
        ]


def main() -> None:
    create_sample_file()
    records = read_records()

    print(f"Valid records: {len(records)}")
    for record in records:
        print(
            f"{record['name']} | {record['course']} | {record['status']}"
        )


if __name__ == "__main__":
    main()
