"""Unit tests for the CSV data management example."""

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import manage_data


class ManageDataTests(unittest.TestCase):
    def test_creates_and_reads_sample_records(self):
        with tempfile.TemporaryDirectory() as folder:
            data_file = Path(folder) / "records.csv"
            with patch.object(manage_data, "DATA_FILE", data_file):
                manage_data.create_sample_file()
                records = manage_data.read_records()

            self.assertEqual(len(records), 3)
            self.assertEqual(records[0]["name"], "Areeb")

    def test_does_not_overwrite_existing_file(self):
        with tempfile.TemporaryDirectory() as folder:
            data_file = Path(folder) / "records.csv"
            data_file.write_text(
                "name,course,status\nCustom,Testing,Ready\n",
                encoding="utf-8",
            )
            with patch.object(manage_data, "DATA_FILE", data_file):
                manage_data.create_sample_file()
                records = manage_data.read_records()

            self.assertEqual(records[0]["name"], "Custom")


if __name__ == "__main__":
    unittest.main()
