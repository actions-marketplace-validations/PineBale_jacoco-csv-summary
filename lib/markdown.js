import { calcPercentage } from "./util.js";

export function generateMarkdownText(report) {
    let r = "";
    r += "# JaCoCo Report\n";
    r += `- Coverage: ${report.Coverage}\n`;
    r += `- Branches: ${report.BranchCoverage}\n`;
    r += "\n";
    r += "## Class Coverage\n";
    r += "Class | Coverage | Branches\n";
    r += "------|----------|---------\n";
    report.Classes.forEach((c, _) => {
        r += `${c.ClassName} | ${calcPercentage(c.Covered, c.Missed)} | ${calcPercentage(c.BranchCovered, c.BranchMissed)}\n`;
    });
    r += "\n\n";
    return r;
}
