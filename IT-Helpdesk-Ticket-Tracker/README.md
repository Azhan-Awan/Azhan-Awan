# IT Helpdesk Ticket Tracker

A small command-line ticket tracker built with Python and the standard library. It demonstrates how a basic support desk could record and review requests.

## Features
- Add a support ticket with a title and requester.
- List saved tickets.
- Mark a ticket as closed using its ID.
- Store tickets in a local CSV file so they remain available between runs.

## Requirements
- Python 3.9 or newer
- No third-party packages

## Commands
```bash
python main.py add "Wi-Fi not connecting" "Amina"
python main.py list
python main.py close 1
python main.py list
```

By default, the app creates and updates `tickets.csv` in the project folder. You can choose another file with `--file`:

```bash
python main.py --file my_tickets.csv list
```

## Learning goals
Practise command-line arguments, CSV storage, functions, input validation, and simple record management.

The included `tickets.csv` contains fictional demonstration records only.
