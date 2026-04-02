import { calcPercentage } from "./util.js";

export function countClassCoverage(csvRows) {
    let v = [];
    csvRows.forEach((row) => {
        v.push({
            ClassName: `${row["PACKAGE"]}.${row["CLASS"]}`,
            Missed: parseInt(row["LINE_MISSED"]),
            Covered: parseInt(row["LINE_COVERED"]),
            BranchMissed: parseInt(row["BRANCH_MISSED"]),
            BranchCovered: parseInt(row["BRANCH_COVERED"])
        });
    });
    return v;
}

export function countTotalCoverage(classCoverage) {
    let totalCovered = 0;
    let totalMissed = 0;
    let totalBranchCovered = 0;
    let totalBranchMissed = 0;
    classCoverage.forEach((row) => {
        totalCovered += row.Covered;
        totalMissed += row.Missed;
        totalBranchCovered += row.BranchCovered;
        totalBranchMissed += row.BranchMissed;
    });
    return {
        Classes: classCoverage,
        Coverage: calcPercentage(totalCovered, totalMissed),
        BranchCoverage: calcPercentage(totalBranchCovered, totalBranchMissed)
    };
}
