"""Unit tests for the CSV Data Quality Checker."""

import tempfile
import unittest
from pathlib import Path

from main import inspect_csv


class DataQualityCheckerTests(unittest.TestCase):
    def check_text(self, content):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "input.csv"
            path.write_text(content, encoding="utf-8")
            return inspect_csv(path)

    def test_detects_blank_duplicate_and_invalid_email(self):
        findings = self.check_text(
            "id,name,email\n"
            "1,Amina,amina@example.com\n"
            "2,,bad-email\n"
            "1,Noor,noor@example.com\n"
        )
        self.assertTrue(any("name is blank" in item for item in findings))
        self.assertTrue(any("duplicate id" in item for item in findings))
        self.assertTrue(any("email looks invalid" in item for item in findings))

    def test_reports_missing_columns(self):
        findings = self.check_text("id,name\n1,Amina\n")
        self.assertTrue(any("Missing required columns" in item
                            for item in findings))

    def test_clean_file_has_no_findings(self):
        findings = self.check_text(
            "id,name,email\n1,Amina,amina@example.com\n"
        )
        self.assertEqual(findings, [])


if __name__ == "__main__":
    unittest.main()
