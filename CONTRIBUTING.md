# Contributing

Thank you for taking an interest in this learning portfolio.

## Scope

This repository contains beginner-friendly practice projects. Contributions should improve correctness, clarity, accessibility, documentation, or test coverage.

## Before making a change

1. Open an issue describing the problem or proposed improvement.
2. Keep changes focused and explain why they are useful.
3. Do not include passwords, API keys, private information, or real personal records.
4. Prefer the Python standard library unless an additional dependency is genuinely needed.

## Local checks

Use Python 3.11 or later.

For an individual project:

```bash
cd Python-Basics
python -m compileall -q .
python -m unittest discover -v -p "test_*.py"
```

Repeat from each project folder. The GitHub Actions workflow runs the same compilation and test-discovery checks for all six folders.

## Pull requests

A pull request should include:

- A clear summary of the change.
- The reason for the change.
- Tests added or updated, where appropriate.
- Test commands and their actual results.
- Screenshots only when a visual change needs them.

Please be respectful and constructive. All contributions are expected to follow the repository's learning-focused scope.
