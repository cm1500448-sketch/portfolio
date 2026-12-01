"""
Number Guessing Game
====================
Author : Cynthia Muli
Email  : blessingcynthia296@gmail.com

The computer picks a random number and gives you hints (too high / too low)
until you guess it.  The game tracks your attempts and shows your score.
"""

import random


def get_difficulty():
    """Ask the player to choose a difficulty level and return the number range."""
    print("\n🎮  NUMBER GUESSING GAME")
    print("=" * 35)
    print("Choose difficulty:")
    print("  1 → Easy   (1 – 50,  10 attempts)")
    print("  2 → Medium (1 – 100,  7 attempts)")
    print("  3 → Hard   (1 – 200,  5 attempts)")

    while True:
        choice = input("\nEnter 1, 2 or 3: ").strip()
        if choice == "1":
            return 1, 50, 10
        elif choice == "2":
            return 2, 100, 7
        elif choice == "3":
            return 3, 200, 5
        else:
            print("❌  Please enter 1, 2 or 3.")


def calculate_score(attempts_used, max_attempts):
    """Return a score out of 100 based on how few attempts were used."""
    return max(0, int(100 * (1 - (attempts_used - 1) / max_attempts)))


def play_game():
    """Run one round of the number guessing game."""
    level, upper, max_attempts = get_difficulty()
    secret = random.randint(1, upper)
    attempts = 0

    print(f"\n✅  I've picked a number between 1 and {upper}.")
    print(f"    You have {max_attempts} attempts.  Good luck!\n")

    while attempts < max_attempts:
        remaining = max_attempts - attempts
        print(f"[Attempt {attempts + 1}/{max_attempts}  |  {remaining} remaining]")

        # Get a valid integer guess
        try:
            guess = int(input(f"Your guess (1–{upper}): ").strip())
        except ValueError:
            print("⚠️   Please enter a whole number.\n")
            continue

        if guess < 1 or guess > upper:
            print(f"⚠️   Enter a number between 1 and {upper}.\n")
            continue

        attempts += 1

        if guess == secret:
            score = calculate_score(attempts, max_attempts)
            print(f"\n🎉  Correct! The number was {secret}.")
            print(f"    You solved it in {attempts} attempt(s).")
            print(f"    Score: {score}/100\n")
            return True, attempts, score
        elif guess < secret:
            diff = secret - guess
            hint = "Way too low 🔽" if diff > 20 else "A little low 🔽"
            print(f"    {hint}  (you said {guess})\n")
        else:
            diff = guess - secret
            hint = "Way too high 🔼" if diff > 20 else "A little high 🔼"
            print(f"    {hint}  (you said {guess})\n")

    print(f"\n💀  Out of attempts!  The number was {secret}.")
    print(f"    Better luck next time!\n")
    return False, max_attempts, 0


def main():
    """Entry point: play multiple rounds and track overall stats."""
    rounds_played = 0
    rounds_won = 0
    total_score = 0

    print("\nWelcome to the Number Guessing Game!")
    print("Built with Python by Cynthia Muli")

    while True:
        won, attempts, score = play_game()
        rounds_played += 1
        if won:
            rounds_won += 1
            total_score += score

        # Show running stats
        win_rate = int((rounds_won / rounds_played) * 100)
        avg_score = int(total_score / rounds_won) if rounds_won else 0
        print("─" * 35)
        print(f"  Rounds: {rounds_played}  |  Won: {rounds_won}  |  Win rate: {win_rate}%")
        if rounds_won:
            print(f"  Average score: {avg_score}/100")
        print("─" * 35)

        again = input("\nPlay again? (y/n): ").strip().lower()
        if again != 'y':
            print("\nThanks for playing!  Goodbye 👋\n")
            break


if __name__ == "__main__":
    main()
