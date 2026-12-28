"""Unit tests for beginner Python examples."""

import unittest

from basics import calculate_average, greet


class BasicsTests(unittest.TestCase):
    def test_greet_uses_supplied_name(self):
        self.assertEqual(greet("Azhan"), "Hello, Azhan!")

    def test_calculate_average(self):
        self.assertEqual(calculate_average([10, 20, 30]), 20)

    def test_average_rejects_empty_list(self):
        with self.assertRaises(ValueError):
            calculate_average([])


if __name__ == "__main__":
    unittest.main()
