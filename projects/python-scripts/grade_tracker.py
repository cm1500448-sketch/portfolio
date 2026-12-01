"""
Student Grade Tracker
=====================
Author : Cynthia Muli
Email  : blessingcynthia296@gmail.com

Enter a list of students with their scores and the program will:
  • Calculate each student's average score
  • Assign a letter grade (A–F)
  • Find the class average
  • Highlight the top performer and the student who needs the most support
  • Print a formatted report
"""


# ── Grade boundaries ──────────────────────────────────────────────────────────
GRADE_SCALE = [
    (90, "A", "Excellent 🏆"),
    (80, "B", "Good 👍"),
    (70, "C", "Average 📘"),
    (60, "D", "Below Average ⚠️"),
    (0,  "F", "Failing ❌"),
]


def assign_grade(average: float) -> tuple[str, str]:
    """Return (letter, description) for the given average."""
    for threshold, letter, description in GRADE_SCALE:
        if average >= threshold:
            return letter, description
    return "F", "Failing ❌"


def get_student_scores() -> dict[str, list[float]]:
    """
    Interactively collect student names and scores.
    Returns a dict: { student_name: [score1, score2, ...] }
    """
    students: dict[str, list[float]] = {}

    print("\n📚  STUDENT GRADE TRACKER")
    print("=" * 40)
    print("Enter each student's name and scores.")
    print("Leave the name blank to finish.\n")

    while True:
        name = input("Student name (or press Enter to finish): ").strip()
        if not name:
            break

        scores: list[float] = []
        print(f"  Enter scores for {name} (press Enter after each; blank to stop):")

        while True:
            raw = input(f"    Score {len(scores) + 1}: ").strip()
            if not raw:
                if not scores:
                    print("    ⚠️  At least one score is required.")
                    continue
                break
            try:
                score = float(raw)
                if 0 <= score <= 100:
                    scores.append(score)
                else:
                    print("    ⚠️  Scores must be between 0 and 100.")
            except ValueError:
                print("    ⚠️  Please enter a valid number.")

        students[name] = scores

    return students


def build_report(students: dict[str, list[float]]) -> None:
    """Calculate averages, assign grades, and print a formatted report."""
    if not students:
        print("\nNo students entered. Exiting.")
        return

    print("\n" + "=" * 60)
    print(f"{'STUDENT GRADE REPORT':^60}")
    print("=" * 60)
    print(f"{'Name':<20} {'Avg':>6}  {'Grade':>5}  {'Status'}")
    print("-" * 60)

    results: list[dict] = []

    for name, scores in students.items():
        average = sum(scores) / len(scores)
        letter, description = assign_grade(average)
        results.append({
            "name": name,
            "scores": scores,
            "average": average,
            "letter": letter,
            "description": description,
        })
        score_str = ", ".join(str(int(s) if s == int(s) else s) for s in scores)
        print(f"{name:<20} {average:>6.1f}  {letter:>5}  {description}")
        print(f"{'':20}  Scores: {score_str}")

    print("=" * 60)

    # Class statistics
    all_averages = [r["average"] for r in results]
    class_avg = sum(all_averages) / len(all_averages)
    top = max(results, key=lambda r: r["average"])
    low = min(results, key=lambda r: r["average"])

    print(f"\n📊  CLASS STATISTICS")
    print(f"   Students       : {len(results)}")
    print(f"   Class Average  : {class_avg:.1f}  ({assign_grade(class_avg)[0]})")
    print(f"   Top Performer  : {top['name']} ({top['average']:.1f} – {top['letter']})")
    print(f"   Needs Support  : {low['name']} ({low['average']:.1f} – {low['letter']})")

    # Grade distribution
    dist: dict[str, int] = {}
    for r in results:
        dist[r["letter"]] = dist.get(r["letter"], 0) + 1

    print(f"\n   Grade Distribution:")
    for letter in ["A", "B", "C", "D", "F"]:
        count = dist.get(letter, 0)
        bar = "█" * count
        print(f"     {letter}  {bar} ({count})")

    print("=" * 60 + "\n")


def demo_mode() -> dict[str, list[float]]:
    """Return a preset class so you can see output without typing."""
    return {
        "Alice Kamau":   [92, 88, 95, 91],
        "Brian Otieno":  [74, 68, 70, 72],
        "Carol Wanjiku": [55, 60, 50, 58],
        "David Mwenda":  [85, 90, 88, 92],
        "Eve Njeri":     [40, 45, 38, 43],
        "Frank Omondi":  [78, 80, 76, 82],
    }


def main():
    print("\nWelcome to the Student Grade Tracker!")
    print("Built with Python by Cynthia Muli")

    choice = input("\nUse demo data? (y/n): ").strip().lower()
    if choice == 'y':
        students = demo_mode()
        print("✅  Loaded demo class of 6 students.")
    else:
        students = get_student_scores()

    build_report(students)


if __name__ == "__main__":
    main()
