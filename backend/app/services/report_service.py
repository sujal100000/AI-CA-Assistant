from datetime import datetime


def generate_report(analysis: dict):
    """
    Generate a professional report from document analysis.
    """

    report = f"""
# AI CA Assistant Report

Generated On: {datetime.now().strftime("%d %B %Y %I:%M %p")}

---

## Document Type
{analysis.get("document_type", "Unknown")}

---

## Summary

{analysis.get("summary", "")}

---

## Important Details

"""

    for item in analysis.get("important_details", []):
        report += f"- {item}\n"

    report += "\n---\n\n## Risks\n\n"

    for risk in analysis.get("risks", []):
        report += f"- {risk}\n"

    report += "\n---\n\n## Recommendations\n\n"

    for rec in analysis.get("recommendations", []):
        report += f"- {rec}\n"

    return report
