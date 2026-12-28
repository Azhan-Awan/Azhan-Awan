"""A tiny CSV-backed IT helpdesk ticket tracker."""

import argparse
import csv
from pathlib import Path

FIELDS = ("id", "requester", "title", "status")


def read_tickets(file_path):
    path = Path(file_path)
    if not path.exists():
        return []
    with path.open("r", encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


def write_tickets(file_path, tickets):
    path = Path(file_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(tickets)


def add_ticket(file_path, requester, title):
    requester = requester.strip()
    title = title.strip()
    if not requester or not title:
        raise ValueError("Requester and title must not be blank.")

    tickets = read_tickets(file_path)
    next_id = max((int(ticket["id"]) for ticket in tickets), default=0) + 1
    ticket = {
        "id": str(next_id),
        "requester": requester,
        "title": title,
        "status": "Open",
    }
    tickets.append(ticket)
    write_tickets(file_path, tickets)
    return ticket


def close_ticket(file_path, ticket_id):
    tickets = read_tickets(file_path)
    for ticket in tickets:
        if ticket["id"] == str(ticket_id):
            ticket["status"] = "Closed"
            write_tickets(file_path, tickets)
            return ticket
    return None


def print_tickets(tickets):
    if not tickets:
        print("No tickets found.")
        return
    for ticket in tickets:
        print(
            f'#{ticket["id"]} | {ticket["status"]} | '
            f'{ticket["requester"]} | {ticket["title"]}'
        )


def main():
    parser = argparse.ArgumentParser(description="Manage simple IT support tickets.")
    parser.add_argument("--file", default=str(Path(__file__).with_name("tickets.csv")))
    commands = parser.add_subparsers(dest="command", required=True)

    add_parser = commands.add_parser("add", help="Add a ticket")
    add_parser.add_argument("title")
    add_parser.add_argument("requester")

    commands.add_parser("list", help="List all tickets")

    close_parser = commands.add_parser("close", help="Close a ticket")
    close_parser.add_argument("ticket_id", type=int)

    args = parser.parse_args()

    try:
        if args.command == "add":
            ticket = add_ticket(args.file, args.requester, args.title)
            print(f'Created ticket #{ticket["id"]}.')
        elif args.command == "list":
            print_tickets(read_tickets(args.file))
        elif args.command == "close":
            ticket = close_ticket(args.file, args.ticket_id)
            if ticket:
                print(f'Closed ticket #{ticket["id"]}.')
            else:
                print(f"Ticket #{args.ticket_id} was not found.")
                return 1
    except (OSError, ValueError, csv.Error) as error:
        print(f"Error: {error}")
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
