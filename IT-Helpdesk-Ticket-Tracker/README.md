# IT Helpdesk Ticket Tracker

A lightweight Python command-line practice project for recording and managing sample IT support requests. Tickets are stored in a local CSV file so they remain available between runs.

**Live portfolio:** https://azhan-awan.github.io/Azhan-Awan/

## Features

- Adds a ticket with a title and requester.
- Lists saved tickets and their current status.
- Closes a ticket by its ID.
- Stores records in a local CSV file.
- Supports choosing a different storage file with the `--file` option.
- Includes fictional demonstration ticket data and unit tests.

## Tech stack

- Python 3.9+
- Python standard library: `argparse`, `csv`, `pathlib`, `unittest`
- CSV for local storage

No third-party packages are required.

## Quick start

Clone the portfolio repository and enter this project folder:

```bash
git clone https://github.com/Azhan-Awan/Azhan-Awan.git
cd Azhan-Awan/IT-Helpdesk-Ticket-Tracker
```

Add a ticket:

```bash
python main.py add "Wi-Fi not connecting" "Amina"
```

List tickets:

```bash
python main.py list
```

Close a ticket by its ID (replace `1` with the ID shown in your list):

```bash
python main.py close 1
python main.py list
```

Choose a different CSV file if needed:

```bash
python main.py --file my_tickets.csv list
```

Run the tests:

```bash
python -m unittest -v
```

## Project files

- `main.py` — command-line interface and ticket operations.
- `tickets.csv` — fictional demonstration tickets; the app creates the file if needed.
- `test_main.py` — unit tests for ticket behavior.

## Screenshots

Capture the terminal after adding and listing a sample ticket. Save it as `../docs/screenshots/it-helpdesk-ticket-tracker.png` from the repository root, then add:

```markdown
![IT Helpdesk Ticket Tracker terminal output](../docs/screenshots/it-helpdesk-ticket-tracker.png)
```

No screenshot is included yet.

## Scope

This is a local educational example, not a production helpdesk platform. It has no authentication, network service, or multi-user access control. Use fictional demonstration data only.
