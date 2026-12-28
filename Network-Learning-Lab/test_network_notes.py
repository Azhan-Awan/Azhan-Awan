"""Unit tests for the networking reference notes."""

import unittest

from network_notes import NETWORK_TERMS


class NetworkNotesTests(unittest.TestCase):
    def test_core_terms_are_documented(self):
        for term in ("IP address", "DNS", "Router", "Switch", "HTTPS"):
            with self.subTest(term=term):
                self.assertIn(term, NETWORK_TERMS)
                self.assertTrue(NETWORK_TERMS[term].strip())

    def test_dns_explanation_mentions_domain_names(self):
        self.assertIn("domain names", NETWORK_TERMS["DNS"])


if __name__ == "__main__":
    unittest.main()
