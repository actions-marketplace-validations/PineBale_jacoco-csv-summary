import { expect, test } from "@jest/globals";
import * as path from "node:path";
import { fileURLToPath } from "url";
import * as fs from "node:fs";
import { countClassCoverage, countTotalCoverage } from "./report.js";
import { generateMarkdownText } from "./markdown.js";
import { parseCSV } from "./util.js";

test("count", () => {
    const rows = parseCSV(
        fs.readFileSync(
            path.join(
                path.dirname(fileURLToPath(import.meta.url)),
                "..",
                "testdata",
                "jacoco.csv"
            ),
            "utf8"
        )
    );
    const c = countClassCoverage(rows);
    c.forEach((row) => {
        expect(row.ClassName).toBeTruthy();
        expect(Number(row.Missed) >= 0).toBeTruthy();
        expect(Number(row.Covered) >= 0).toBeTruthy();
        expect(Number(row.BranchMissed) >= 0).toBeTruthy();
        expect(Number(row.BranchMissed) >= 0).toBeTruthy();
    });

    const r = countTotalCoverage(c);
    expect(r.Classes === c).toBeTruthy();
    expect(r.Coverage).toBeTruthy();
    expect(r.BranchCoverage).toBeTruthy();
    expect(r.Coverage).toBeTruthy();
    expect(r.BranchCoverage).toBeTruthy();

    const m = generateMarkdownText(r);
    expect(m).toBeTruthy();
    expect(m.length > 0).toBeTruthy();
    expect(m.includes("# JaCoCo Report")).toBeTruthy();
    expect(m.includes("- Coverage: ")).toBeTruthy();
    expect(m.includes("- Branches: ")).toBeTruthy();
    expect(m.includes("## Class Coverage")).toBeTruthy();
    expect(m.includes("Class | Coverage | Branches")).toBeTruthy();
    console.log(m);
});
