"""Unit tests for the Student Records Analyzer."""

import tempfile
import unittest
from pathlib import Path

from main import build_summary, load_students


class StudentRecordsTests(unittest.TestCase):
    def test_summary_calculations(self):
        records = [
            {"name": "Areeb", "subject": "Math", "marks": 80.0},
            {"name": "Noor", "subject": "Physics", "marks": 100.0},
        ]
        result = build_summary(records)

        self.assertEqual(result["count"], 2)
        self.assertEqual(result["average"], 90.0)
        self.assertEqual(result["highest_name"], "Noor")

    def test_empty_summary_is_rejected(self):
        with self.assertRaises(ValueError):
            build_summary([])

    def test_invalid_marks_are_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            csv_path = Path(folder) / "bad.csv"
            csv_path.write_text(
                "name,subject,marks\nAreeb,Math,120\n",
                encoding="utf-8",
            )
            with self.assertRaises(ValueError):
                load_students(csv_path)


if __name__ == "__main__":
    unittest.main()
