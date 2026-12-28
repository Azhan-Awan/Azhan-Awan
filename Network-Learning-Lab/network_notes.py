"""A small reference sheet for networking fundamentals."""


NETWORK_TERMS = {
    "IP address": "A logical address used to identify an interface on an IP network.",
    "DNS": "The Domain Name System translates domain names into IP addresses.",
    "Router": "A device that forwards packets between different networks.",
    "Switch": "A device that connects devices within a local area network.",
    "HTTPS": "HTTP protected by encryption using TLS.",
}


def main() -> None:
    for term, explanation in NETWORK_TERMS.items():
        print(f"{term}: {explanation}")


if __name__ == "__main__":
    main()
