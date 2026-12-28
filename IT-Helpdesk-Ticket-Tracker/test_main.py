"""Unit tests for the IT Helpdesk Ticket Tracker."""

import tempfile
import unittest
from pathlib import Path

from main import add_ticket, close_ticket, read_tickets


class TicketTrackerTests(unittest.TestCase):
    def test_add_and_close_ticket(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "tickets.csv"
            created = add_ticket(path, "Amina", "Wi-Fi issue")
            self.assertEqual(created["id"], "1")
            self.assertEqual(created["status"], "Open")

            closed = close_ticket(path, 1)
            self.assertEqual(closed["status"], "Closed")
            self.assertEqual(read_tickets(path)[0]["status"], "Closed")

    def test_rejects_blank_fields(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "tickets.csv"
            with self.assertRaises(ValueError):
                add_ticket(path, " ", "Wi-Fi issue")


if __name__ == "__main__":
    unittest.main()
