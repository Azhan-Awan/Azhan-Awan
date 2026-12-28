"""Small examples for practising Python fundamentals."""


def greet(name: str) -> str:
    """Return a friendly greeting."""
    return f"Hello, {name}!"


def calculate_average(numbers: list[float]) -> float:
    """Calculate the average of a non-empty list of numbers."""
    if not numbers:
        raise ValueError("Please provide at least one number.")
    return sum(numbers) / len(numbers)


def main() -> None:
    print(greet("Learner"))

    scores = [78, 85, 92]
    print("Scores:", scores)
    print("Average:", calculate_average(scores))

    for number in range(1, 6):
        print(f"{number} squared is {number ** 2}")


if __name__ == "__main__":
    main()
