"""Analyze a small CSV file containing fictional student records."""

import csv
from pathlib import Path

DATA_FILE = Path(__file__).with_name("students.csv")


def load_students(file_path=DATA_FILE):
    """Load valid student rows from a CSV file."""
    students = []

    with open(file_path, newline="", encoding="utf-8") as csv_file:
        reader = csv.DictReader(csv_file)
        required_fields = {"name", "subject", "marks"}

        if not reader.fieldnames or not required_fields.issubset(reader.fieldnames):
            raise ValueError("CSV must contain name, subject, and marks columns.")

        for line_number, row in enumerate(reader, start=2):
            name = (row.get("name") or "").strip()
            subject = (row.get("subject") or "").strip()

            try:
                marks = float(row.get("marks", ""))
            except (TypeError, ValueError):
                raise ValueError(f"Invalid marks on line {line_number}.")

            if not name or not subject:
                raise ValueError(f"Name and subject are required on line {line_number}.")
            if not 0 <= marks <= 100:
                raise ValueError(f"Marks must be between 0 and 100 on line {line_number}.")

            students.append({"name": name, "subject": subject, "marks": marks})

    return students


def build_summary(students):
    """Return basic summary information for a list of student records."""
    if not students:
        raise ValueError("At least one student record is required.")

    average = sum(student["marks"] for student in students) / len(students)
    highest = max(students, key=lambda student: student["marks"])

    return {
        "count": len(students),
        "average": average,
        "highest_name": highest["name"],
        "highest_marks": highest["marks"],
    }


def main():
    try:
        students = load_students()
        summary = build_summary(students)
    except (OSError, ValueError) as error:
        print(f"Could not analyze records: {error}")
        return

    print("Student Records Summary")
    print("-----------------------")
    print(f"Records: {summary['count']}")
    print(f"Average marks: {summary['average']:.2f}")
    print(
        f"Highest marks: {summary['highest_marks']:.1f} "
        f"({summary['highest_name']})"
    )


if __name__ == "__main__":
    main()
