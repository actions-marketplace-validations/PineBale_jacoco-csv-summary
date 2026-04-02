import { expect, test } from "@jest/globals";
import * as path from "node:path";
import { fileURLToPath } from "url";
import * as fs from "node:fs";
import { parseCSV } from "./util.js";

test("Read jacoco.csv", () => {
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
    expect(rows.length).toBeGreaterThanOrEqual(7);
    rows.forEach((row) => {
        expect(row["GROUP"]).toBeTruthy();
        expect(row["PACKAGE"]).toBeTruthy();
        expect(row["CLASS"]).toBeTruthy();
        expect(row["INSTRUCTION_MISSED"]).toBeTruthy();
        expect(row["INSTRUCTION_COVERED"]).toBeTruthy();
        expect(row["BRANCH_MISSED"]).toBeTruthy();
        expect(row["BRANCH_COVERED"]).toBeTruthy();
        expect(row["LINE_MISSED"]).toBeTruthy();
        expect(row["LINE_COVERED"]).toBeTruthy();
        expect(row["COMPLEXITY_MISSED"]).toBeTruthy();
        expect(row["COMPLEXITY_COVERED"]).toBeTruthy();
        expect(row["METHOD_MISSED"]).toBeTruthy();
        expect(row["METHOD_COVERED"]).toBeTruthy();
    });
});
